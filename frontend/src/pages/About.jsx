import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function About() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 bg-grid-16 mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]"></div>
        <div className="absolute inset-0 bg-linear-to-b from-teal-500/10 via-transparent to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="text-center">
            <div className="inline-block p-3 bg-teal-500/10 rounded-2xl mb-6 border border-teal-500/20">
              <span className="text-4xl">📚</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-6 tracking-tight">
              About{" "}
              <span className="text-teal-400 font-medium">ExamSecure</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Revolutionizing online examinations with AI-powered proctoring and
              secure assessment solutions for educational institutions
              worldwide.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              {!user && (
                <Link
                  to="/signup"
                  className="px-6 py-3 bg-linear-to-r from-teal-600 to-teal-500 text-white rounded-xl hover:from-teal-700 hover:to-teal-600 transition-all shadow-lg shadow-teal-600/20 font-medium"
                >
                  Get Started Free
                </Link>
              )}
              <Link
                to="/exams"
                className="px-6 py-3 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-800 transition-colors font-medium"
              >
                Browse Exams
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-light text-white mb-6">
              Our Mission
            </h2>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
              To provide a secure, accessible, and intelligent examination
              platform that maintains academic integrity while making online
              assessments seamless for educators and students alike.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/50 bg-slate-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "50k+", label: "Exams Conducted", icon: "📝" },
              { value: "100+", label: "Institutions", icon: "🏛️" },
              { value: "99.8%", label: "Detection Accuracy", icon: "🎯" },
              { value: "24/7", label: "Support", icon: "🛡️" },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div className="text-2xl sm:text-3xl font-light text-teal-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-light text-white text-center mb-12">
            Why Choose <span className="text-teal-400">ExamSecure</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "👁️",
                title: "AI Face Monitoring",
                description:
                  "Advanced AI detects multiple faces, gaze direction, and suspicious behavior in real-time.",
                color: "from-teal-500/20 to-teal-600/20",
              },
              {
                icon: "🛡️",
                title: "Secure Sessions",
                description:
                  "Tamper-proof environment with timed sessions and auto-submission features.",
                color: "from-blue-500/20 to-blue-600/20",
              },
              {
                icon: "📊",
                title: "Detailed Analytics",
                description:
                  "Comprehensive reports on student performance and violation detection.",
                color: "from-purple-500/20 to-purple-600/20",
              },
              {
                icon: "⚡",
                title: "Real-time Monitoring",
                description:
                  "Live monitoring dashboard for administrators to track ongoing exams.",
                color: "from-yellow-500/20 to-yellow-600/20",
              },
              {
                icon: "🔒",
                title: "Enterprise Security",
                description:
                  "Bank-level encryption and security protocols to protect sensitive data.",
                color: "from-green-500/20 to-green-600/20",
              },
              {
                icon: "🎯",
                title: "Customizable Rules",
                description:
                  "Set custom violation rules and thresholds based on your requirements.",
                color: "from-pink-500/20 to-pink-600/20",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-linear-to-br from-slate-800/30 to-slate-800/10 rounded-xl border border-slate-700/50 p-6 hover:border-teal-500/30 transition-all hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 bg-linear-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 border border-teal-500/20`}
                >
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/50 bg-slate-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-light text-white text-center mb-12">
            How It <span className="text-teal-400">Works</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Create Exam",
                description:
                  "Set up your exam with custom questions, duration, and proctoring rules.",
                icon: "📝",
              },
              {
                step: "02",
                title: "Students Attend",
                description:
                  "Students join using a secure link with AI monitoring activated.",
                icon: "👥",
              },
              {
                step: "03",
                title: "Review Results",
                description:
                  "Analyze performance metrics and review violation reports.",
                icon: "📊",
              },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-teal-500/10 rounded-full blur-xl"></div>
                <div className="inline-block w-16 h-16 bg-linear-to-br from-teal-500/20 to-teal-600/20 rounded-2xl items-center justify-center mb-4 border border-teal-500/30 text-2xl">
                  {item.icon}
                </div>
                <div className="text-sm text-teal-400 font-mono mb-2">
                  {item.step}
                </div>
                <h3 className="text-lg font-medium text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-light text-white text-center mb-4">
            Our <span className="text-teal-400">Team</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 text-center max-w-2xl mx-auto mb-12">
            Dedicated professionals committed to academic integrity and
            technological innovation
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Dr. Sarah Chen", role: "Founder & CEO", image: "👩‍🔬" },
              {
                name: "Prof. James Wilson",
                role: "Head of Education",
                image: "👨‍🏫",
              },
              { name: "Michael Rodriguez", role: "CTO", image: "👨‍💻" },
              {
                name: "Dr. Emily Parker",
                role: "AI Research Lead",
                image: "👩‍💻",
              },
            ].map((member) => (
              <div key={member.name} className="text-center group">
                <div className="w-24 h-24 mx-auto bg-linear-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center mb-3 border border-slate-600/30 group-hover:scale-105 transition-transform">
                  <span className="text-4xl">{member.image}</span>
                </div>
                <h3 className="text-sm font-medium text-white">
                  {member.name}
                </h3>
                <p className="text-xs text-slate-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/50 bg-slate-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-light text-white text-center mb-12">
            Trusted by <span className="text-teal-400">Educators</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "ExamSecure has transformed how we conduct online exams. The AI monitoring gives us complete confidence in our assessment integrity.",
                author: "Dr. Robert Martinez",
                role: "Dean of Academics, Tech University",
                image: "👨‍🎓",
              },
              {
                quote:
                  "The platform is intuitive for both faculty and students. The violation detection is incredibly accurate.",
                author: "Prof. Lisa Thompson",
                role: "Department Head, State College",
                image: "👩‍🎓",
              },
              {
                quote:
                  "We've reduced cheating incidents by 95% since implementing ExamSecure. It's an essential tool for modern education.",
                author: "Dr. David Kim",
                role: "Director of Assessment, Online Institute",
                image: "👨‍🔬",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-slate-800/30 rounded-xl border border-slate-700/50 p-6"
              >
                <div className="text-3xl text-teal-400/30 mb-3">"</div>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                  {testimonial.quote}
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-linear-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center">
                    <span className="text-lg">{testimonial.image}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="text-2xl sm:text-3xl font-light text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mb-8 max-w-2xl mx-auto">
            Join thousands of educators who trust ExamSecure for their online
            examination needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {!user && (
              <Link
                to="/signup"
                className="px-6 py-3 bg-linear-to-r from-teal-600 to-teal-500 text-white rounded-xl hover:from-teal-700 hover:to-teal-600 transition-all shadow-lg shadow-teal-600/20 font-medium"
              >
                Start Free Trial
              </Link>
            )}
            <Link
              to="/contact"
              className="px-6 py-3 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-800 transition-colors font-medium"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>

      <footer className="border-t border-slate-800/50 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-linear-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">ES</span>
              </div>
              <span className="text-sm font-medium text-white">ExamSecure</span>
              <span className="text-xs text-slate-600 ml-2">© 2024</span>
            </div>
            <div className="flex space-x-6 text-xs text-slate-500">
              <Link
                to="/privacy"
                className="hover:text-slate-300 transition-colors"
              >
                Privacy
              </Link>
              <Link
                to="/terms"
                className="hover:text-slate-300 transition-colors"
              >
                Terms
              </Link>
              <Link
                to="/contact"
                className="hover:text-slate-300 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About;
