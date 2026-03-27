import { Link } from "react-router-dom";
import { FiCheckCircle, FiHome, FiBarChart2 } from "react-icons/fi";

function Completed() {
  return (
    <div className="min-h-[90vh] bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-slate-800 shadow-xl p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto bg-teal-500/10 rounded-2xl flex items-center justify-center border border-teal-500/20">
              <FiCheckCircle className="text-teal-400 text-4xl" />
            </div>
          </div>

          <div className="inline-block px-3 py-1 bg-teal-500/10 border border-teal-500/20 rounded-full mb-4">
            <span className="text-xs text-teal-400 font-medium">
              Submission Successful
            </span>
          </div>

          <h1 className="text-2xl font-semibold text-white mb-2">
            Exam Completed!
          </h1>

          <p className="text-sm text-slate-400 mb-8 leading-relaxed">
            Your responses have been saved successfully. You will be notified
            once results are available.
          </p>

          <div className="space-y-3">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-500/20"
            >
              <span>Return to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Completed;
