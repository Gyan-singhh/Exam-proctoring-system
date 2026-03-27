import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";

function Home() {
  const { user } = useAuth();

  return (
    <div className="bg-slate-900">
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(20,184,166,0.1),transparent_50%)]"></div>

        <div className="relative grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <div className="inline-block px-3 py-1 bg-teal-500/10 border border-teal-500/20 rounded text-teal-400 text-sm mb-6">
              🚀 NEW: AI Proctoring 2.0
            </div>

            <h1 className="text-5xl font-bold text-white mb-6">
              Secure Online Exams
              <span className="block text-teal-400">Powered by AI</span>
            </h1>

            <p className="text-lg text-slate-400 mb-8">
              Real-time monitoring, intelligent violation detection, and
              seamless exam sessions for students and institutions.
            </p>

            <div className="flex gap-4">
              <Link
                to={user ? "/exams" : "/auth/signup"}
                className="px-6 py-3 bg-teal-600 text-white rounded-lg text-sm hover:bg-teal-700 transition-colors"
              >
                {user ? "View Exams" : "Get Started Free"}
              </Link>
              <Link
                to="/about"
                className="px-6 py-3 border-2 border-teal-600/30 text-teal-400 rounded-lg text-sm hover:bg-teal-600/10 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="relative h-96 hidden md:block">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-600/20 rounded-3xl rotate-12"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-600/20 rounded-3xl -rotate-6"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 border-2 border-teal-500/30 rounded-full"></div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-white mb-2">
              Why Choose ExamSecure?
            </h2>
            <p className="text-slate-400">
              Comprehensive proctoring solutions for modern education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-teal-500/50 transition-colors">
              <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center mb-4">
                <span className="text-lg text-teal-400">👁️</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">
                AI Face Monitoring
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Advanced AI detects multiple faces, gaze direction, and
                suspicious behavior in real-time with 99.8% accuracy.
              </p>
            </div>

            <div className="p-6 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-teal-500/50 transition-colors">
              <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center mb-4">
                <span className="text-lg text-teal-400">🛡️</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">
                Secure Exam Sessions
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Automated exam management with timed sessions, auto-submission,
                and tamper-proof environment.
              </p>
            </div>

            <div className="p-6 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-teal-500/50 transition-colors">
              <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center mb-4">
                <span className="text-lg text-teal-400">🎯</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">
                Admin Dashboard
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Create exams, monitor live sessions, track violations, and
                generate detailed analytics reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-slate-800 bg-slate-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-medium text-teal-400 mb-1">
                99.8%
              </div>
              <div className="text-sm text-slate-400">Detection Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-medium text-teal-400 mb-1">
                24/7
              </div>
              <div className="text-sm text-slate-400">Monitoring Support</div>
            </div>
            <div>
              <div className="text-2xl font-medium text-teal-400 mb-1">
                50k+
              </div>
              <div className="text-sm text-slate-400">Exams Conducted</div>
            </div>
            <div>
              <div className="text-2xl font-medium text-teal-400 mb-1">
                100+
              </div>
              <div className="text-sm text-slate-400">Institutions</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-medium text-white mb-3">
            Ready to Get Started?
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            Join thousands of educators who trust ExamSecure for their online
            exam needs
          </p>
          <Link
            to={user ? "/exams" : "/auth/signup"}
            className="inline-flex px-6 py-2.5 bg-teal-600 text-white rounded-lg text-sm hover:bg-teal-700 transition-colors"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>

      <footer className="py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="mb-4 md:mb-0">
              <span className="text-white font-medium">ExamSecure</span>
              <span className="text-slate-500 mx-2">•</span>
              <span className="text-slate-400">
                Trusted by institutions worldwide
              </span>
            </div>
            <div className="text-slate-400">
              © {new Date().getFullYear()} ExamSecure. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
