import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

function Test() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        videoRef.current.srcObject = stream;
      } catch (err) {
        setError("Camera access denied");
      }
    };

    startCamera();
  }, []);

  useEffect(() => {
    const sendFrame = async () => {
      if (!videoRef.current || !canvasRef.current) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;

      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

      const image = canvas.toDataURL("image/jpeg");

      try {
        const response = await axios.post("http://localhost:5000/api/violations/image", {
          image,
          session_id: "test-session-id", 
        });

        setData(response.data);
        setError(null);
      } catch (err) {
        console.error("Error sending frame:", err);
        setError("Backend not reachable");
      }
    };

    const interval = setInterval(sendFrame, 1000);

    return () => clearInterval(interval);
  }, []);

  const isOk = data?.status === "OK";

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Proctoring Test (Live Camera)
        </h1>

        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full rounded-xl mb-4 border"
        />

        <canvas ref={canvasRef} style={{ display: "none" }} />

        {error && (
          <div className="mb-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        {data && (
          <div
            className={`rounded-xl p-6 border ${
              isOk ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
            }`}
          >
            <h3 className="text-lg font-semibold">
              Status:
              <span
                className={isOk ? "text-green-600 ml-2" : "text-red-600 ml-2"}
              >
                {data.status}
              </span>
            </h3>

            <p className="text-sm text-gray-600 mt-1">Reason: {data.reason}</p>

            <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
              <div className="bg-white rounded-lg p-3 border">
                <p className="text-gray-500">Face Count</p>
                <p className="text-lg font-bold">{data.face_count}</p>
              </div>

              <div className="bg-white rounded-lg p-3 border">
                <p className="text-gray-500">Looking Away</p>
                <p
                  className={`text-lg font-bold ${
                    data.looking_away ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {data.looking_away ? "Yes" : "No"}
                </p>
              </div>
            </div>
            <div>
              {data?.objects_detected && (
                <div className="mt-4">
                  <p className="text-gray-500">Objects Detected:</p>
                  <ul className="list-disc pl-5">
                    {data.objects_detected.map((obj, index) => (
                      <li key={index} className="text-sm">
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Test;
