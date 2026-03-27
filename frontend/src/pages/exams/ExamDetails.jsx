import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getExamById, deleteQuestion } from "../../services/api.service.js";
import QuestionForm from "../../components/QuestionForm.jsx";
import Loader from "../../components/Loader.jsx";

function ExamDetails() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadExam();
  }, [examId]);

  const loadExam = async () => {
    const { data } = await getExamById(examId);
    setExam(data.exam);
    setQuestions(data.questions || []);
    setLoading(false);
  };

  const handleDeleteQuestion = async (questionId) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      await deleteQuestion(questionId);
      loadExam();
    }
  };

  if (loading) return <Loader />;

  return (
    <div className=" bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/exams")}
              className="group flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
            >
              <span className="group-hover:-translate-x-1 transition-transform">
                ←
              </span>
              <span className="text-sm">Back</span>
            </button>
            <div className="w-px h-6 bg-slate-700"></div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-3">
                <h1 className="text-xl sm:text-2xl font-medium text-white truncate">
                  {exam.title}
                </h1>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                    exam.is_published
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full mr-1 ${
                      exam.is_published
                        ? "bg-green-400 animate-pulse"
                        : "bg-yellow-400"
                    }`}
                  ></span>
                  {exam.is_published ? "Published" : "Draft"}
                </span>
              </div>
              {exam.description && (
                <p className="text-xs text-slate-500 mt-1">
                  {exam.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end space-x-3">
            <div className="flex items-center space-x-2">
              <div className="px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700/50">
                <span className="text-xs text-slate-400">⏱️ </span>
                <span className="text-xs text-white font-medium">
                  {exam.duration} min
                </span>
              </div>
              <div className="px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700/50">
                <span className="text-xs text-slate-400">📝 </span>
                <span className="text-xs text-white font-medium">
                  {questions.length}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button className="disable px-4 py-2 bg-teal-600 text-white rounded-lg text-sm hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20">
                Edit Exam
              </button>
            </div>
          </div>
        </div>

        <div className="bg-linear-to-b from-slate-800/20 to-slate-800/10 rounded-xl border border-slate-700/30 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 bg-slate-800/40 border-b border-slate-700/30">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-teal-500/10 rounded-lg flex items-center justify-center border border-teal-500/20">
                <span className="text-teal-400 text-sm">📋</span>
              </div>
              <div>
                <h2 className="text-sm font-medium text-white">Questions</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage exam questions
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className={`relative overflow-hidden group px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                showAddForm
                  ? "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  : "bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-600/20"
              }`}
            >
              <span className="relative flex items-center">
                <span className="mr-1.5 text-lg">
                  {showAddForm ? "−" : "+"}
                </span>
                {showAddForm ? "Close" : "Add Question"}
              </span>
            </button>
          </div>

          {showAddForm && (
            <QuestionForm
              examId={examId}
              loadExam={loadExam}
              setShowAddForm={setShowAddForm}
            />
          )}

          {questions.length === 0 ? (
            <div className="text-center py-16">
              <div className="relative inline-block">
                <div className="w-20 h-20 bg-linear-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-600/30 rotate-6">
                  <span className="text-3xl text-slate-500">📝</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-teal-500/20 rounded-full blur-xl"></div>
              </div>
              <h3 className="text-base font-medium text-white mb-2">
                No questions yet
              </h3>
              <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
                Start building your exam by adding your first question
              </p>
              <button
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center px-5 py-2.5 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20"
              >
                <span className="mr-2">+</span>
                Add First Question
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-700/30">
              {questions.map((q, index) => (
                <div
                  key={q.id}
                  className="group p-6 hover:bg-slate-800/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="flex items-center justify-center w-7 h-7 bg-linear-to-br from-teal-500/10 to-teal-600/10 rounded-lg border border-teal-500/20">
                        <span className="text-xs font-medium text-teal-400">
                          {index + 1}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-white leading-relaxed">
                          {q.question_text}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                          {q.options?.map((opt, optIndex) => (
                            <div
                              key={opt.id}
                              className={`flex items-center p-3 rounded-lg border ${
                                opt.is_correct
                                  ? "border-teal-500/30 bg-teal-500/5"
                                  : "border-slate-700/30 bg-slate-800/30"
                              }`}
                            >
                              <span className="text-xs font-medium text-slate-500 w-5">
                                {String.fromCharCode(65 + optIndex)}.
                              </span>
                              <span
                                className={`text-xs flex-1 ${opt.is_correct ? "text-teal-400" : "text-slate-400"}`}
                              >
                                {opt.text || opt.option_text}
                              </span>
                              {opt.is_correct && (
                                <span className="ml-2 px-1.5 py-0.5 bg-teal-500/10 text-teal-400 text-xs rounded border border-teal-500/20">
                                  ✓
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 text-xs text-red-400/70 hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {questions.length > 0 && (
          <div className="mt-4 flex items-center justify-end space-x-4 text-xs text-slate-600">
            <span>
              ✓{" "}
              {
                questions.filter((q) => q.options?.some((o) => o.is_correct))
                  .length
              }{" "}
              with correct answers
            </span>
            <span>•</span>
            <span>
              Total{" "}
              {questions.reduce((acc, q) => acc + (q.options?.length || 0), 0)}{" "}
              options
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExamDetails;
