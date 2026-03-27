import { useEffect, useState } from "react";
import Loader from "../../components/Loader.jsx";
import { useParams, useNavigate } from "react-router-dom";
import { getCandidateViolations } from "../../services/api.service.js";

function ViolationDetails() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await getCandidateViolations(sessionId);
      
        setData(res);
      } catch (error) {
        console.error("Failed to fetch candidate details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [sessionId]);

  if (loading) return <Loader />;

  if (!data) return null;

  return (
    <div className=" bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
          >
            <span className="group-hover:-translate-x-1 transition-transform">
              ←
            </span>
            <span className="text-sm">Back</span>
          </button>
          <div className="w-px h-6 bg-slate-700"></div>
          <h1 className="text-xl sm:text-2xl font-medium text-white">
            Candidate Details
          </h1>
        </div>

        <div className="bg-linear-to-b from-slate-800/50 to-slate-800/30 rounded-xl border border-slate-700/50 p-5 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center border border-teal-500/20">
                <span className="text-2xl text-teal-400">👤</span>
              </div>
              <div>
                <h2 className="text-lg font-medium text-white">
                  {data?.candidate?.name}
                </h2>
                <p className="text-sm text-slate-400">
                  {data?.candidate?.email}
                </p>
              </div>
            </div>
            <span
              className={`self-start sm:self-center px-3 py-1.5 rounded-full text-xs font-medium ${
                data.candidate.status === "completed"
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : data.candidate.status === "in_progress"
                    ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                    : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full mr-1.5 inline-block ${
                  data?.candidate?.status === "completed"
                    ? "bg-green-400"
                    : data?.candidate?.status === "in_progress"
                      ? "bg-yellow-400"
                      : "bg-slate-500"
                }`}
              ></span>
              {data?.candidate?.status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
            <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs text-slate-400 mb-1">Exam</div>
              <div className="text-sm font-medium text-white truncate">
                {data.candidate.exam_title}
              </div>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs text-slate-400 mb-1">Score</div>
              <div className="text-xl font-light text-teal-400">
                {data.candidate.score ?? "—"}
              </div>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs text-slate-400 mb-1">Correct</div>
              <div className="text-sm font-medium text-white">
                {data?.candidate?.correct_answers} /{" "}
                {data?.candidate?.total_questions}
              </div>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs text-slate-400 mb-1">Violations</div>
              <div
                className={`text-sm font-medium ${data?.violations?.length > 0 ? "text-red-400" : "text-green-400"}`}
              >
                {data?.violations.length ?? 0}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/20 rounded-xl border border-slate-700/50 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-white flex items-center">
              <span className="text-red-400 mr-2">⚠️</span>
              Violations Detected
            </h2>
            <span className="text-xs text-slate-400 bg-slate-800/50 px-2 py-1 rounded-md">
              {data?.violations?.length ?? 0} total
            </span>
          </div>

          {data?.violations?.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-green-500/20">
                <span className="text-xl text-green-400">✓</span>
              </div>
              <p className="text-sm text-slate-400">
                No violations detected for this candidate
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {data.violations.map((v) => (
                <div
                  key={v.id}
                  className="bg-slate-800/30 border border-red-500/20 rounded-lg p-4 hover:border-red-500/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    {v.image_url && (
                      <div className="sm:w-48 shrink-0">
                        <img
                          src={v.image_url}
                          alt="violation"
                          className="w-full rounded-lg border border-slate-700"
                        />
                      </div>
                    )}

                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mb-2 ${
                              v.severity === "high"
                                ? "bg-red-500/10 text-red-400 border border-red-500/20"
                                : v.severity === "medium"
                                  ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                                  : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                v.severity === "high"
                                  ? "bg-red-400"
                                  : v.severity === "medium"
                                    ? "bg-yellow-400"
                                    : "bg-slate-400"
                              }`}
                            ></span>
                            {v.severity} severity
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {new Date(v.detected_at).toLocaleString()}
                        </span>
                      </div>

                      <p className="text-sm text-white">
                        <span className="text-slate-400">Type:</span>{" "}
                        {v.violation_type}
                      </p>

                      {(v.face_count !== undefined ||
                        v.looking_away !== undefined) && (
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          {v.face_count !== undefined && (
                            <div className="bg-slate-800/50 rounded-lg p-2">
                              <div className="text-xs text-slate-400">
                                Faces Detected
                              </div>
                              <div className="text-sm font-medium text-white">
                                {v.face_count}
                              </div>
                            </div>
                          )}
                          {v.looking_away !== undefined && (
                            <div className="bg-slate-800/50 rounded-lg p-2">
                              <div className="text-xs text-slate-400">
                                Looking Away
                              </div>
                              <div
                                className={`text-sm font-medium ${v.looking_away ? "text-red-400" : "text-green-400"}`}
                              >
                                {v.looking_away ? "Yes" : "No"}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViolationDetails;
