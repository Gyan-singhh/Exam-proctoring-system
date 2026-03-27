import dotenv from "dotenv";
import pkg from "pg";
import axios from "axios";

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

pool
  .connect()
  .then(() => console.log("Connected to database"))
  .catch((err) => console.error("DB connection error:", err));

const callPythonDetection = async (imageBase64) => {
  const response = await axios.post(process.env.PYTHON_SERVICE_URL, {
    image: imageBase64,
  });
  return response.data;
};

const saveDetectionLog = async (sessionId, data) => {
  await pool.query(
    `
        INSERT INTO face_detection_logs
        (session_id, face_count, looking_away, multiple_faces)
        VALUES ($1, $2, $3, $4)
        `,
    [sessionId, data.face_count, data.looking_away, data.face_count > 1],
  );
};

const saveViolation = async (sessionId, type, severity) => {
  await pool.query(
    `
        INSERT INTO violations
        (session_id, violation_type, severity)
        VALUES ($1, $2, $3)
        `,
    [sessionId, type, severity],
  );
};

const applyRules = async (sessionId, detection) => {
  if (detection.face_count === 0) {
    await saveViolation(sessionId, "NO_FACE", 3);
  }

  if (detection.face_count > 1) {
    await saveViolation(sessionId, "MULTIPLE_FACES", 5);
  }

  if (detection.looking_away) {
    await saveViolation(sessionId, "LOOKING_AWAY", 2);
  }
};

export { pool, callPythonDetection, saveDetectionLog, applyRules };
