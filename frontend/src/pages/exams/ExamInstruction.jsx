import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiCamera, FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import { startExam } from "../../services/api.service.js";
function ExamInstructions() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const [cameraStatus, setCameraStatus] = useState("checking");
  const [cameraError, setCameraError] = useState("");
  const handleStartExam = async () => {
    try {
      const { data } = await startExam(examId);
 
      navigate(`/sessions/${data?.id}`);
    } catch (error) {
      console.error("Failed to start exam:", error);
    }
  };

  useEffect(() => {
    checkCameraAccess();
    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const checkCameraAccess = async () => {
    try {
      setCameraStatus("checking");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraStatus("success");
    } catch (err) {
      setCameraStatus("error");
      setCameraError(
        err.name === "NotAllowedError"
          ? "Camera access denied. Please enable camera access."
          : err.name === "NotFoundError"
            ? "No camera found. Please connect a camera."
            : "Unable to access camera. Please try again.",
      );
    }
  };

  return (
    <div className="flex items-center justify-center px-4 py-8">
      <div className="max-w-5xl w-full">
        <div>
          <div>
            <h1 className="text-2xl font-semibold text-white">
              Exam Instructions
            </h1>
            <p className="text-sm text-slate-400 mt-1.5">
              Review rules and verify camera
            </p>
          </div>

          <div className="px-4 py-2">
            <div className="flex flex-col lg:flex-row gap-10">
              <div className="flex-1">
                <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
                  Rules
                </h2>

                <div className="space-y-3.5">
                  {[
                    "Camera must remain on throughout exam",
                    "Face must be clearly visible",
                    "No looking away from screen",
                    "No other people in camera view",
                    "No switching tabs or apps",
                    "Violations may lead to disqualification",
                  ].map((rule, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-teal-400 text-sm mt-1">•</span>
                      <span className="text-sm text-slate-300 leading-relaxed">
                        {rule}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-88">
                <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
                  <h2 className="text-sm font-medium text-white mb-4 flex items-center gap-2">
                    <FiCamera className="text-teal-400" />
                    Camera Check
                  </h2>

                  <div className="relative mb-5">
                    <div
                      className={`rounded-xl overflow-hidden bg-slate-950 border-2 ${
                        cameraStatus === "success"
                          ? "border-teal-500/50"
                          : cameraStatus === "error"
                            ? "border-red-500/50"
                            : "border-slate-700"
                      }`}
                    >
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full aspect-video object-cover"
                      />

                      {(cameraStatus === "checking" ||
                        cameraStatus === "error") && (
                        <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center">
                          {cameraStatus === "checking" ? (
                            <div className="text-center">
                              <div className="w-7 h-7 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                              <p className="text-xs text-slate-300">
                                Checking...
                              </p>
                            </div>
                          ) : (
                            <div className="text-center">
                              <FiAlertCircle className="text-2xl text-red-400 mx-auto mb-2" />
                              <p className="text-xs text-slate-300 mb-2">
                                Camera failed
                              </p>
                              <button
                                onClick={checkCameraAccess}
                                className="text-xs text-teal-400 underline"
                              >
                                Try again
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="absolute -bottom-3 left-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-sm shadow-lg ${
                          cameraStatus === "success"
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : cameraStatus === "error"
                              ? "bg-red-500/20 text-red-400 border border-red-500/30"
                              : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            cameraStatus === "success"
                              ? "bg-green-400 animate-pulse"
                              : cameraStatus === "error"
                                ? "bg-red-400"
                                : "bg-slate-400"
                          }`}
                        />
                        {cameraStatus === "success"
                          ? "Ready"
                          : cameraStatus === "error"
                            ? "Error"
                            : "Checking"}
                      </span>
                    </div>
                  </div>

                  {cameraError && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-2.5 mb-3">
                      <p className="text-xs text-red-400 flex items-start gap-2">
                        <FiAlertCircle className="text-sm mt-0.5" />
                        <span>{cameraError}</span>
                      </p>
                    </div>
                  )}

                  {cameraStatus === "success" && (
                    <div className="bg-teal-500/10 border border-teal-500/20 rounded-lg p-2.5">
                      <p className="text-xs text-teal-400 flex items-center gap-2">
                        <FiCheckCircle className="text-sm" />
                        Camera ready
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8 pt-5 border-t border-slate-800">
              <button
                onClick={() => navigate("/exams")}
                className="flex-1 px-4 py-2.5 text-sm bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 border border-slate-700 font-medium"
              >
                Back
              </button>

              <button
                onClick={handleStartExam}
                disabled={cameraStatus !== "success"}
                className={`flex-1 px-4 py-2.5 text-sm rounded-lg font-medium ${
                  cameraStatus === "success"
                    ? "bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-500/20 cursor-pointer"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                }`}
              >
                {cameraStatus === "success" ? "Start Exam" : "Camera Required"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExamInstructions;
