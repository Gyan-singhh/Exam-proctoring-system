import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAllSessionsForExam } from "../../services/api.service.js";
import Loader from "../../components/Loader.jsx";

function ExamCandidates() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await getAllSessionsForExam(examId);
   
        setData(res);
      } catch (error) {
        console.error("Failed to fetch candidates", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCandidates();
  }, [examId]);

  if (loading) return <Loader />;

  return (
    <div className=" bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate(`/exams`)}
              className="group flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
            >
              <span className="group-hover:-translate-x-1 transition-transform">
                ←
              </span>
              <span className="text-sm">Back to Exam</span>
            </button>
            <div className="w-px h-6 bg-slate-700"></div>
            <div>
              <h1 className="text-xl sm:text-2xl font-medium text-white">
                Candidates
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                {data.length} {data.length === 1 ? "candidate" : "candidates"}{" "}
                enrolled
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <span className="text-xs text-slate-400">Submitted: </span>
              <span className="text-xs text-white font-medium">
                {data.filter((d) => d.status === "completed").length}
              </span>
            </div>
            <div className="px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <span className="text-xs text-slate-400">Avg Score: </span>
              <span className="text-xs text-teal-400 font-medium">
                {Math.round(
                  data.reduce((acc, curr) => acc + (curr.score || 0), 0) /
                    (data.length || 1),
                )}
                %
              </span>
            </div>
          </div>
        </div>

        <div className="hidden lg:block bg-slate-800/20 rounded-xl border border-slate-700/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50 bg-slate-800/40">
                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Name
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Email
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Score
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Violations
                </th>
                <th className="text-right py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr
                  key={row.session_id}
                  className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="text-sm font-medium text-white">
                      {row.name}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm text-slate-400">{row.email}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`text-sm font-medium ${
                        row.score ? "text-teal-400" : "text-slate-500"
                      }`}
                    >
                      {row.score ?? "—"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        row.status === "completed"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : row.status === "in_progress"
                            ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                            : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                          row.status === "completed"
                            ? "bg-green-400"
                            : row.status === "in_progress"
                              ? "bg-yellow-400"
                              : "bg-slate-500"
                        }`}
                      ></span>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`text-sm font-medium ${
                        row.violation_count > 0
                          ? "text-red-400"
                          : "text-slate-500"
                      }`}
                    >
                      {row.violation_count}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end">
                      <button
                        onClick={() =>
                          navigate(`/admin/sessions/${row.session_id}`)
                        }
                        className="px-3 py-1.5 text-xs bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors shadow-sm shadow-teal-600/20"
                      >
                        View Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {data.length === 0 && (
            <div className="text-center py-12">
              <div className="text-slate-600 text-4xl mb-3">👥</div>
              <p className="text-sm text-slate-400">
                No candidates enrolled yet
              </p>
            </div>
          )}
        </div>

        <div className="lg:hidden space-y-3">
          {data.length > 0 ? (
            data.map((row) => (
              <div
                key={row.session_id}
                className="bg-slate-800/30 rounded-xl border border-slate-700/50 p-4 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-medium text-white">
                      {row.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{row.email}</p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                      row.status === "completed"
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : row.status === "in_progress"
                          ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 py-2">
                  <div className="text-center">
                    <div className="text-sm font-medium text-white">
                      {row.score ?? "—"}
                    </div>
                    <div className="text-xs text-slate-500">Score</div>
                  </div>
                  <div className="text-center">
                    <div
                      className={`text-sm font-medium ${row.violation_count > 0 ? "text-red-400" : "text-white"}`}
                    >
                      {row.violation_count}
                    </div>
                    <div className="text-xs text-slate-500">Violations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium text-white">
                      {row.submitted_at
                        ? new Date(row.submitted_at).toLocaleDateString()
                        : "—"}
                    </div>
                    <div className="text-xs text-slate-500">Submitted</div>
                  </div>
                </div>

                <button
                  onClick={() => navigate(`/admin/sessions/${row.session_id}`)}
                  className="w-full mt-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm hover:bg-teal-700 transition-colors active:scale-[0.98]"
                >
                  View Details
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl text-slate-600">👥</span>
              </div>
              <p className="text-sm text-slate-400">
                No candidates enrolled yet
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ExamCandidates;
