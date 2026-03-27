import React, { useState } from "react";
import { createQuestion } from "../services/api.service.js";

function QuestionForm({ examId, loadExam, setShowAddForm }) {
  const [newQuestion, setNewQuestion] = useState("");
  const [newOptions, setNewOptions] = useState(["", "", "", ""]);
  const [newCorrect, setNewCorrect] = useState(0);

  const handleAddQuestion = async () => {
    if (!newQuestion.trim()) {
      alert("Please enter a question");
      return;
    }
    if (newOptions.some((opt) => !opt.trim())) {
      alert("Please fill in all options");
      return;
    }

    const res = await createQuestion(examId, {
      question_text: newQuestion,
      options: newOptions.map((text, i) => ({
        text,
        is_correct: i === newCorrect,
      })),
    });
 

    setNewQuestion("");
    setNewOptions(["", "", "", ""]);
    setNewCorrect(0);
    setShowAddForm(false);
    loadExam();
  };

  return (
    <div className="p-5 border-b border-slate-700/30 bg-linear-to-b from-slate-800/40 to-slate-800/20">
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Question Text
          </label>
          <textarea
            className="w-full px-3 py-2 bg-slate-900/60 border border-slate-700 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-transparent transition-all resize-none"
            placeholder="Enter your question..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            rows="1"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Answer Options
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {newOptions.map((opt, i) => (
              <div
                key={i}
                className={`flex items-center px-2.5 py-2 border rounded-md transition-all ${
                  newCorrect === i
                    ? "border-teal-500/50 bg-teal-500/5"
                    : "border-slate-700 bg-slate-800/40 hover:border-slate-600"
                }`}
              >
                <span className="text-xs font-medium text-slate-500 w-5">
                  {String.fromCharCode(65 + i)}
                </span>

                <input
                  className="flex-1 px-2 py-1 bg-transparent border-none focus:outline-none text-sm text-white placeholder-slate-500"
                  placeholder={`Option ${i + 1}`}
                  value={opt}
                  onChange={(e) => {
                    const copy = [...newOptions];
                    copy[i] = e.target.value;
                    setNewOptions(copy);
                  }}
                />

                <button
                  type="button"
                  onClick={() => setNewCorrect(i)}
                  className={`ml-2 w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                    newCorrect === i
                      ? "border-teal-500 bg-teal-500/20"
                      : "border-slate-600 hover:border-teal-500/50"
                  }`}
                >
                  {newCorrect === i && (
                    <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={handleAddQuestion}
            className="px-4 py-1.5 bg-teal-600 text-white text-xs rounded-md hover:bg-teal-700 transition-colors shadow-md shadow-teal-600/20"
          >
            Save
          </button>

          <button
            onClick={() => {
              setNewQuestion("");
              setNewOptions(["", "", "", ""]);
              setNewCorrect(0);
            }}
            className="px-4 py-1.5 border border-slate-700 text-slate-300 text-xs rounded-md hover:bg-slate-800 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuestionForm;
