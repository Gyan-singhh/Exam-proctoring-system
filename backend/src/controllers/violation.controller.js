import axios from "axios";
import { pool } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import { cloudinary } from "../app.js";

const tabViolationHandler = AsyncHandler(async (req, res) => {
  const { sessionId, tab_status } = req.body;

  if (!sessionId || !tab_status) {
    throw new ApiError(400, "sessionId and tab_status are required");
  }

  const severity = tab_status === "tab_hidden" ? 5 : 1;

  await pool.query(
    `INSERT INTO violations
       (session_id, violation_type, severity, event_metadata)
       VALUES ($1, $2, $3, $4)`,
    [sessionId, "tab_activity", severity, JSON.stringify({ tab_status })],
  );

  return res
    .status(201)
    .json(new ApiResponse(201, null, "Tab activity logged"));
});

const keyViolationHandler = AsyncHandler(async (req, res) => {
  const { sessionId, key, ctrl, alt, meta } = req.body;

  if (!sessionId || !key) {
    throw new ApiError(400, "sessionId and key are required");
  }

  const ignoredKeys = /^[0-9+\-*/]$/;

  if (ignoredKeys.test(key)) {
    return res.status(200).json(new ApiResponse(200, null, "Key ignored"));
  }

  const severity = 2;

  await pool.query(
    `INSERT INTO violations
       (session_id, violation_type, severity, key_pressed, event_metadata)
       VALUES ($1, $2, $3, $4, $5)`,
    [
      sessionId,
      "key_activity",
      severity,
      key,
      JSON.stringify({ ctrl, alt, meta }),
    ],
  );

  return res
    .status(201)
    .json(new ApiResponse(201, null, "Key violation logged"));
});

const imageViolationHandler = AsyncHandler(async (req, res) => {
  const { image, session_id } = req.body;

  if (!session_id) {
    throw new ApiError(400, "session_id is required");
  }
  if (!image) {
    return res.status(400).json({ message: "No image provided" });
  }

  const response = await axios.post("http://localhost:8000/proctoring", {
    image,
  });

  const result = response.data;

  if (result.status === "VIOLATION") {
    const uploadResult = await cloudinary.uploader.upload(image, {
      folder: "proctoring_violations",
    });

    const imageUrl = uploadResult.secure_url;
    const imagePublicId = uploadResult.public_id;

    const SEVERITY_MAP = {
      no_face: 4,
      multiple_faces: 8,
      looking_away: 3,
      object_detected: 6,
    };

    let severity = 0;
    for (const reason of result.reasons || []) {
      severity = Math.max(severity, SEVERITY_MAP[reason] || 1);
    }

    await pool.query(
      `
          INSERT INTO violations (
            session_id,
            violation_type,
            severity,
            face_count,
            looking_away,
            objects_detected,
            image_public_id,
            image_url
          )
          VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
          `,
      [
        session_id,
        JSON.stringify(result.reasons),
        severity,
        result.face_count,
        result.looking_away,
        JSON.stringify(result.objects_detected),
        imagePublicId,
        imageUrl,
      ],
    );
  }
  return res.json({
    ...result,
  });
});

export { tabViolationHandler, keyViolationHandler, imageViolationHandler };
