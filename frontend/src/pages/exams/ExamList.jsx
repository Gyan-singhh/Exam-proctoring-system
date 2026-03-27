import { useEffect, useState } from "react";
import { getExams } from "../../services/api.service.js";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { togglePublish } from "../../services/api.service.js";
import { deleteExam } from "../../services/api.service.js";

function ExamList() {
  const [exams, setExams] = useState([]);
  const { user } = useAuth();

  const handleDelete = (examId) => {
    if (window.confirm("Are you sure you want to delete this exam?")) {
      deleteExam(examId).then(() => {
        setExams(exams.filter((exam) => exam.id !== examId));
      });
    }
  };

  const handleTogglePublish = async (examId, currentValue) => {
    try {
      await togglePublish(examId, !currentValue);
      setExams((prevExams) =>
        prevExams.map((exam) =>
          exam.id === examId ? { ...exam, is_published: !currentValue } : exam,
        ),
      );
    } catch (error) {
      console.error("Failed to toggle publish", error);
    }
  };

  useEffect(() => {
    getExams().then((res) => setExams(res.data));
  }, []);

  return (
    <div className=" bg-slate-900">
      <div className="hidden lg:block fixed left-0 top-0 h-full w-64 bg-slate-800/30 backdrop-blur-sm border-r border-slate-700/50 p-6">
        <div className="flex items-center space-x-2 mb-8">
          <span className="text-sm font-medium text-white">Exam List</span>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Overview
            </h2>
            <span className="text-xs text-slate-600">•</span>
          </div>
          <div className="space-y-3">
            <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-2xl font-light text-white">
                {exams.length}
              </div>
              <div className="text-xs text-slate-500 flex items-center mt-1">
                <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-1.5"></span>
                Total Exams
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-2xl font-light text-teal-400">
                {exams.filter((e) => e.is_published).length}
              </div>
              <div className="text-xs text-slate-500 flex items-center mt-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span>
                Published
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-2xl font-light text-slate-400">
                {exams.filter((e) => !e.is_published).length}
              </div>
              <div className="text-xs text-slate-500 flex items-center mt-1">
                <span className="w-1.5 h-1.5 bg-yellow-500/70 rounded-full mr-1.5"></span>
                Drafts
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Quick Actions
            </h2>
            <span className="text-xs text-slate-600">⚡</span>
          </div>
          <div className="space-y-2">
            {user?.role === "admin" && (<Link
              to="/exams/create"
              className="group flex items-center justify-between w-full px-4 py-2.5 bg-linear-to-r from-teal-600 to-teal-500 text-white rounded-lg text-sm hover:from-teal-700 hover:to-teal-600 transition-all duration-200 shadow-lg shadow-teal-500/20"
            >
              <span>+ New Exam</span>
              <span className="text-teal-200 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>)}

            <button className="flex items-center justify-between w-full px-4 py-2.5 bg-slate-800/50 text-slate-300 rounded-lg text-sm hover:bg-slate-700/50 transition-colors border border-slate-700/50">
              <span>Filter Exams</span>
              <span className="text-slate-500">⌘F</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="border-t border-slate-700/50 pt-4">
            <div className="text-xs text-slate-600">
              Last updated • {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:ml-64">
        <div className="lg:hidden bg-slate-800/30 border-b border-slate-700/50 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-medium text-white">Exam List</span>
            </div>
            <Link
              to="/exams/create"
              className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm hover:bg-teal-700 transition-colors"
            >
              + New
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-slate-800/50 rounded-lg p-2 border border-slate-700/50">
              <div className="text-lg font-light text-white">
                {exams.length}
              </div>
              <div className="text-xs text-slate-500">Total</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-2 border border-slate-700/50">
              <div className="text-lg font-light text-teal-400">
                {exams.filter((e) => e.is_published).length}
              </div>
              <div className="text-xs text-slate-500">Live</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-2 border border-slate-700/50">
              <div className="text-lg font-light text-slate-400">
                {exams.filter((e) => !e.is_published).length}
              </div>
              <div className="text-xs text-slate-500">Drafts</div>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-6">
          <div className="hidden lg:block mb-3">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-light text-white mb-2 tracking-tight">
                  Exam List
                </h1>
                <p className="text-slate-500 text-sm flex items-center">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-2"></span>
                  Manage and monitor your exams
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/20 rounded-xl border border-slate-700/50 overflow-hidden backdrop-blur-sm">
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700/50 bg-slate-800/40">
                    <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center space-x-1">
                        <span>Exam</span>
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Duration
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Owner
                    </th>
                    <th className="text-right py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {exams.map((exam) => {
                    const isAuthor = user && exam.created_by === user.id;

                    return (
                      <tr
                        key={exam.id}
                        className="group border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-linear-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center text-sm">
                              📄
                            </div>
                            <div>
                              <div className="text-sm font-medium text-white group-hover:text-teal-400 transition-colors">
                                {exam.title}
                              </div>
                              {exam.description && (
                                <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                  {exam.description}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                              exam.is_published
                                ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                                : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
                            }`}
                          >
                            {exam.is_published ? "Published" : "Draft"}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-sm text-slate-400">
                            {exam.duration} min
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          {isAuthor ? (
                            <span className="inline-flex items-center text-xs bg-teal-500/10 text-teal-400 px-2 py-1 rounded-md border border-teal-500/20">
                              You
                            </span>
                          ) : (
                            <span className="text-xs text-slate-500 flex items-center">
                              Other
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-end space-x-1">
                            {isAuthor && (
                              <Link
                                to={`/exams/${exam.id}`}
                                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-md transition-all"
                              >
                                View
                              </Link>
                            )}

                            {isAuthor && (
                              <>
                                <Link
                                  to={`/admin/exams/${exam.id}/candidates`}
                                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-md transition-all"
                                >
                                  Candidates
                                </Link>

                                <button
                                  onClick={() =>
                                    handleTogglePublish(
                                      exam.id,
                                      exam.is_published,
                                    )
                                  }
                                  className={`px-3 py-1.5 text-xs rounded-md transition-all ${
                                    exam.is_published
                                      ? "text-slate-400 hover:text-white hover:bg-slate-700/50"
                                      : "bg-teal-600 text-white hover:bg-teal-700 shadow-sm shadow-teal-600/20"
                                  }`}
                                >
                                  {exam.is_published ? "Unpublish" : "Publish"}
                                </button>

                                <button
                                  onClick={() => handleDelete(exam.id)}
                                  className="px-3 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-md transition-all"
                                >
                                  Delete
                                </button>
                              </>
                            )}

                            {!isAuthor && exam.is_published && (
                              <Link
                                to={`/exams/${exam.id}/instructions`}
                                className="px-3 py-1.5 text-xs bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20"
                              >
                                Attend
                              </Link>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="lg:hidden p-4 space-y-4">
              {exams.length > 0 ? (
                exams.map((exam) => {
                  const isAuthor = user && exam.created_by === user.id;

                  return (
                    <div
                      key={exam.id}
                      className="bg-slate-800/50 rounded-lg border border-slate-700/50 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-base font-medium text-white mb-1">
                            {exam.title}
                          </h3>
                          <div className="flex items-center space-x-2">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                                exam.is_published
                                  ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                                  : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
                              }`}
                            >
                              {exam.is_published ? "Published" : "Draft"}
                            </span>
                            <span className="text-xs text-slate-500">
                              {exam.duration} min
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          {isAuthor && (
                            <button
                              onClick={() =>
                                handleTogglePublish(exam.id, exam.is_published)
                              }
                              className={`px-2 py-1 text-xs rounded ${
                                exam.is_published
                                  ? "text-slate-400 hover:text-white"
                                  : "bg-teal-600 text-white"
                              }`}
                            >
                              {exam.is_published ? "Unpublish" : "Publish"}
                            </button>
                          )}
                        </div>
                      </div>

                      {exam.description && (
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {exam.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-700/50">
                        {isAuthor && (
                          <Link
                            to={`/exams/${exam.id}`}
                            className="px-3 py-1.5 text-xs bg-slate-700/50 text-slate-300 rounded-md hover:bg-slate-600/50 transition-colors"
                          >
                            View
                          </Link>
                        )}

                        {isAuthor && (
                          <>
                            <Link
                              to={`/admin/exams/${exam.id}/candidates`}
                              className="px-3 py-1.5 text-xs bg-slate-700/50 text-slate-300 rounded-md hover:bg-slate-600/50 transition-colors"
                            >
                              Candidates
                            </Link>

                            <button
                              onClick={() => handleDelete(exam.id)}
                              className="px-3 py-1.5 text-xs bg-red-500/10 text-red-400 rounded-md hover:bg-red-500/20 transition-colors"
                            >
                              Delete
                            </button>
                          </>
                        )}

                        {!isAuthor && exam.is_published && (
                          <Link
                            to={`/exams/${exam.id}/instructions`}
                            className="px-3 py-1.5 text-xs bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors ml-auto"
                          >
                            Attend Exam
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                /* Mobile Empty State */
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700/50">
                    <span className="text-2xl text-slate-600">📝</span>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">
                    No exams available
                  </h3>
                  <p className="text-slate-500 text-sm mb-4">
                    Create your first exam to get started
                  </p>
                  <Link
                    to="/exams/create"
                    className="inline-flex items-center px-4 py-2 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700 transition-colors"
                  >
                    Create Exam
                  </Link>
                </div>
              )}
            </div>

            {exams.length === 0 && (
              <div className="hidden lg:block">
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700/50">
                    <span className="text-3xl text-slate-600">📝</span>
                  </div>
                  <h3 className="text-xl font-light text-white mb-2">
                    No exams available
                  </h3>
                  <p className="text-slate-500 text-sm mb-6 max-w-sm mx-auto">
                    Get started by creating your first exam. It only takes a few
                    minutes.
                  </p>
                  <Link
                    to="/exams/create"
                    className="inline-flex items-center px-5 py-2.5 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20"
                  >
                    <span>Create Your First Exam</span>
                    <span className="ml-2">→</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExamList;
