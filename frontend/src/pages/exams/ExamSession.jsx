import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getQuestions,
  saveAnswer,
  submitExam,
  sendFrameToBackend,
} from "../../services/api.service.js";
import Loader from "../../components/Loader.jsx";

function ExamSession() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [proctoringData, setProctoringData] = useState(null);
  const [cameraError, setCameraError] = useState(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        videoRef.current.srcObject = stream;
      } catch (err) {
        setCameraError(
          "Camera access denied. Please enable camera to continue.",
        );
      }
    };

    startCamera();
  }, []);

  useEffect(() => {
    const sendFrame = async () => {
      if (!videoRef.current || !canvasRef.current || cameraError) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      if (videoRef.current.videoWidth && videoRef.current.videoHeight) {
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

        const image = canvas.toDataURL("image/jpeg");

        try {
          const response = await sendFrameToBackend({
            image,
            session_id: sessionId,
          });
    
          setProctoringData(response);
        } catch (err) {
          console.error("Error sending frame:", err);
        }
      }
    };

    const interval = setInterval(sendFrame, 2000);
    return () => clearInterval(interval);
  }, [sessionId, cameraError]);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await getQuestions(sessionId);
 
        const minutes = Number(res.data.remainingMinutes);

        if (!isNaN(minutes)) {
          setTimeLeft(Math.max(0, Math.floor(minutes * 60)));
        }
        setQuestions(res.data.questions);
      } catch (error) {
        console.error("Failed to load questions:", error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [sessionId]);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const isViolation = proctoringData?.status === "VIOLATION";
  const question = questions[currentIndex];

  const handleSelect = async (optionId) => {
    setAnswers({
      ...answers,
      [question.question_id]: optionId,
    });

    await saveAnswer(sessionId, {
      questionId: question.question_id,
      optionId,
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (submitting) return;
    try {
      setSubmitting(true);
      await submitExam(sessionId);
      navigate("/exams/completed");
    } catch (error) {
      console.error("Failed to submit exam:", error);
      setSubmitting(false);
    }
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours}:${minutes < 10 ? "0" : ""}${minutes}:${
      seconds < 10 ? "0" : ""
    }${seconds}`;
  };

  if (loading) return <Loader />;

  if (!questions?.length) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800/30 rounded-xl border border-slate-700/50 p-8 max-w-md text-center">
          <span className="text-4xl mb-4 block">📝</span>
          <h2 className="text-xl font-medium text-white mb-2">
            No Questions Available
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            This exam doesn't have any questions yet.
          </p>
          <button
            onClick={() => navigate("/exams")}
            className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            Back to Exams
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen lg:h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white lg:overflow-hidden">
      <div className="h-full max-w-7xl mx-auto px-6 py-3 flex flex-col">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight bg-linear-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Online Assessment
            </h1>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-1 mb-2">
              <span className="w-1 h-1 bg-teal-400 rounded-full"></span>
              Complete all questions before time runs out
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700 text-xs">
              Answered : {Object.keys(answers).length}
            </div>

            <div className="bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700 text-xs">
              Remaining : {questions.length - Object.keys(answers).length}
            </div>

            <div
              className={`px-3 py-2 rounded-lg border text-xs font-semibold ${
                timeLeft < 300
                  ? "bg-red-500/10 border-red-500/30 text-red-400"
                  : "bg-slate-800 border-slate-700 text-teal-400"
              }`}
            >
              ⏱ {formatTime(timeLeft)}
            </div>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0">
          <div className="lg:col-span-2 h-full">
            <div className="h-full bg-slate-900/80 backdrop-blur-xl rounded-xl border border-slate-800 shadow-xl p-5 flex flex-col">
              <div className="shrink-0 mb-4">
                <span className="text-xs text-teal-400 font-medium">
                  Question {currentIndex + 1} of {questions.length}
                </span>
              </div>

              <div className="shrink-0 mb-4">
                <h2 className="text-lg font-medium leading-snug text-slate-100">
                  {question.question_text}
                </h2>
              </div>

              <div className="flex-1 overflow-y-auto min-h-0 space-y-2 pr-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {question.options.map((opt, index) => {
                  const isSelected = answers[question.question_id] === opt.id;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(opt.id)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        isSelected
                          ? "border-teal-500 bg-teal-600"
                          : "border-slate-700 bg-slate-800 hover:bg-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`
                        w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0
                        ${
                          isSelected
                            ? "border-white bg-white"
                            : "border-slate-500"
                        }
                      `}
                        >
                          {isSelected && (
                            <span className="text-[10px] text-teal-600 font-bold">
                              ✓
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-slate-200 flex-1">
                          {opt.option_text}
                        </span>
                        <span
                          className={`
                        text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0
                        ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-slate-700 text-slate-400"
                        }
                      `}
                        >
                          {String.fromCharCode(65 + index)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="shrink-0 flex justify-between mt-4 pt-3 border-t border-slate-800">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="px-4 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-40 transition-all text-xs flex items-center gap-1"
                >
                  ← Prev
                </button>

                <div className="text-xs text-slate-500">
                  {currentIndex + 1} / {questions.length}
                </div>

                {currentIndex === questions.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 transition-all text-xs font-medium"
                  >
                    {submitting ? "..." : "Submit"}
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="px-4 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 transition-all text-xs flex items-center gap-1"
                  >
                    Next →
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="h-full flex flex-col gap-4">
            <div className="shrink-0 bg-slate-900/80 backdrop-blur-xl rounded-xl border border-slate-800 shadow-xl overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-800">
                <h3 className="text-xs font-semibold flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                  </span>
                  Live Proctoring
                </h3>
              </div>

              <div className="p-3">
                <div className="relative rounded-lg overflow-hidden border border-slate-700">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full aspect-video object-cover"
                  />
                  <canvas ref={canvasRef} style={{ display: "none" }} />

                  {proctoringData && (
                    <div className="absolute top-2 right-2">
                      <div
                        className={`
                      px-2 py-0.5 rounded-full text-[10px] font-medium backdrop-blur-sm flex items-center gap-1
                      ${
                        !isViolation
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-red-500/20 text-red-400 border border-red-500/30"
                      }
                    `}
                      >
                        <span
                          className={`w-1 h-1 rounded-full ${!isViolation ? "bg-green-400 animate-pulse" : "bg-red-400"}`}
                        ></span>
                        {!isViolation ? "OK" : "Violation"}
                      </div>
                    </div>
                  )}
                </div>

                {proctoringData && (
                  <div className="grid grid-cols-2 gap-1 mt-2 text-[10px]">
                    <div className="bg-slate-800/40 px-2 py-1 rounded border border-slate-700">
                      <span className="text-slate-400">Face Count :</span>{" "}
                      <span className="text-white font-medium">
                        {proctoringData.face_count}
                      </span>
                    </div>

                    <div className="bg-slate-800/40 px-2 py-1 rounded border border-slate-700">
                      <span className="text-slate-400">Looking Away :</span>{" "}
                      <span
                        className={`font-medium ${proctoringData.looking_away ? "text-red-400" : "text-green-400"}`}
                      >
                        {proctoringData.looking_away ? "Yes" : "No"}
                      </span>
                    </div>

                    <div className="bg-slate-800/40 px-2 py-1 rounded border border-slate-700">
                      <span className="text-slate-400">Object : </span>{" "}
                      <span
                        className={`font-medium ${proctoringData.object_violation ? "text-red-400" : "text-green-400"}`}
                      >
                        {proctoringData.object_violation ? "Yes" : "No"}
                      </span>
                    </div>

                    <div className="bg-slate-800/40 px-2 py-1 rounded border border-slate-700 truncate">
                      <span className="text-slate-400">
                        Detected Objects :{" "}
                      </span>{" "}
                      <span className="text-white font-medium">
                        {proctoringData.objects_detected?.length > 0
                          ? proctoringData.objects_detected.join(", ")
                          : "None"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="h-50 bg-slate-900/80 backdrop-blur-xl rounded-xl border border-slate-800 shadow-xl flex flex-col">
              <div className="shrink-0 px-4 py-2 border-b border-slate-800">
                <h3 className="text-xs font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  Question Navigator
                </h3>
              </div>

              <div className="flex-1 overflow-y-auto p-2 hide-scrollbar">
                <div className="grid grid-cols-5 gap-1.5">
                  {questions.map((q, idx) => {
                    const isAnswered = answers[q.question_id];
                    const isCurrent = idx === currentIndex;

                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`
              aspect-square rounded-lg text-xs font-medium transition-all
              ${isCurrent ? "ring-2 ring-teal-500" : ""}
              ${
                isAnswered
                  ? "bg-teal-600 text-white"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }
            `}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="shrink-0 px-4 py-1 border-t border-slate-800 bg-slate-800/30">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-slate-400">
                    <span className="text-teal-400 font-semibold">
                      {Object.keys(answers).length}
                    </span>{" "}
                    Answered
                  </span>
                  <span className="text-slate-600">|</span>
                  <span className="text-slate-400">
                    <span className="text-blue-400 font-semibold">
                      {questions.length - Object.keys(answers).length}
                    </span>{" "}
                    Left
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExamSession;
