import { useState } from "react";
import { createExam } from "../../services/api.service.js";
import { useNavigate } from "react-router-dom";

function ExamForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await createExam({
      title,
      description,
      duration_minutes: Number(duration),
    });
    navigate(`/exams/${data.id}`);
  };

  return (
    <div className=" bg-slate-900 flex">
      <div className="hidden lg:block w-96 bg-linear-to-b from-slate-800/50 to-slate-900/50 border-r border-slate-700/30 p-8">
        <div className="sticky top-4">
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center">
              <span className="text-teal-400 mr-2">📋</span>
              What to Include
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 bg-slate-800/20 p-3 rounded-lg border border-slate-700/50">
                <div className="w-6 h-6 bg-teal-500/10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-teal-400 text-sm">1</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    Basic Details
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Title, description, and duration
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-slate-800/20 p-3 rounded-lg border border-slate-700/50">
                <div className="w-6 h-6 bg-teal-500/10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-teal-400 text-sm">2</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Questions</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Add questions with multiple options
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-slate-800/20 p-3 rounded-lg border border-slate-700/50">
                <div className="w-6 h-6 bg-teal-500/10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-teal-400 text-sm">3</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Review</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Final checks and publish
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-linear-to-br from-teal-500/10 to-transparent rounded-xl p-5 border border-teal-500/20 mb-8">
            <h4 className="text-sm font-medium text-white mb-4 flex items-center">
              <span className="text-teal-400 mr-2">💡</span>
              Pro Tips
            </h4>

            <ul className="space-y-2">
              <li className="flex items-start text-xs text-slate-300">
                <span className="text-teal-400 mr-2">•</span>
                Include subject and level in the exam title.
              </li>

              <li className="flex items-start text-xs text-slate-300">
                <span className="text-teal-400 mr-2">•</span>
                Keep the title clear, searchable, and under 100 characters.
              </li>

              <li className="flex items-start text-xs text-slate-300">
                <span className="text-teal-400 mr-2">•</span>
                Use 1 minute per question as a baseline for duration.
              </li>

              <li className="flex items-start text-xs text-slate-300">
                <span className="text-teal-400 mr-2">•</span>
                Add extra time buffer for complex or calculation-heavy
                questions.
              </li>

              <li className="flex items-start text-xs text-slate-300">
                <span className="text-teal-400 mr-2">•</span>
                Provide clear instructions to reduce confusion during the exam.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
          <div className="min-h-full flex items-start justify-center p-4 lg:p-6">
            <div className="w-full max-w-2xl">
              <div className="sticky top-0 bg-slate-900/80 backdrop-blur-sm pt-2 pb-4 z-10">
                <h2 className="text-2xl font-medium text-white">
                  Create New Exam
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Fill in the basic details to get started
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <label className="block text-xs font-medium text-slate-300 mb-2">
                  Exam Title <span className="text-teal-400">*</span>
                </label>
                <input
                  className="w-full px-3.5 py-2.5 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-transparent transition-all text-white placeholder-slate-500 text-sm"
                  placeholder="e.g., Advanced Mathematics Final"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />

                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Description
                </label>
                <textarea
                  className="w-full px-3.5 py-2 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-transparent transition-all text-white placeholder-slate-500 resize-none text-sm"
                  placeholder="Describe exam topics, instructions, and rules..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="2"
                />

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Duration (minutes) <span className="text-teal-400">*</span>
                  </label>
                  <div className="flex items-center space-x-3 px-2">
                    <div className="relative flex-1 max-w-35">
                      <input
                        type="number"
                        min="1"
                        max="480"
                        className="w-full px-3.5 py-2.5 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-transparent transition-all text-white placeholder-slate-500 text-sm"
                        placeholder="60"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
                        min
                      </span>
                    </div>

                    <div className="flex space-x-1.5">
                      {[30, 60, 90, 120].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDuration(preset.toString())}
                          className={`px-2.5 py-1.5 text-xs rounded-lg transition-colors ${
                            Number(duration) === preset
                              ? "bg-teal-600 text-white"
                              : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                          }`}
                        >
                          {preset}m
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="block text-xs font-medium text-slate-300 mb-2">
                  Quick Templates
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    {
                      name: "Standard",
                      time: 60,
                      icon: "📚",
                      desc: "Balanced",
                    },
                    { name: "Quiz", time: 30, icon: "⚡", desc: "Quick" },
                    {
                      name: "Final",
                      time: 120,
                      icon: "🎓",
                      desc: "Comprehensive",
                    },
                    {
                      name: "Practice",
                      time: 45,
                      icon: "✏️",
                      desc: "Self-study",
                    },
                  ].map((template) => (
                    <button
                      key={template.name}
                      type="button"
                      onClick={() => {
                        setTitle(template.name + " Exam");
                        setDuration(template.time.toString());
                      }}
                      className="group p-2 bg-slate-800/30 border border-slate-700 rounded-lg hover:border-teal-500/30 transition-all text-center"
                    >
                      <span className="text-xl mb-0.5 block group-hover:scale-110 transition-transform">
                        {template.icon}
                      </span>
                      <p className="text-xs font-medium text-white">
                        {template.name}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {template.time}min
                      </p>
                    </button>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="flex-1 px-5 py-2 bg-linear-to-r from-teal-600 to-teal-500 text-white rounded-xl hover:from-teal-700 hover:to-teal-600 transition-all shadow-lg shadow-teal-600/20 font-medium text-sm"
                  >
                    Create Exam
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/exams")}
                    className="px-5 py-2.5 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-800 transition-colors font-medium text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExamForm;
