import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Users, Award, ShieldCheck, ArrowRight, Play, Star, 
  FlaskConical, Calculator, Book, Brain, Target, Trophy, Zap,
  CheckCircle2, GraduationCap
} from 'lucide-react';

const Home: React.FC = () => {
  const stats = [
    { label: 'Active Learners', value: '12,000+', icon: <Users className="text-blue-600" />, change: '+15% this year' },
    { label: 'PhD Faculty', value: '85+', icon: <Award className="text-blue-600" />, change: 'Expert mentors' },
    { label: 'Board Top 10s', value: '450+', icon: <Trophy className="text-blue-600" />, change: 'Record breaking' },
    { label: 'Success Rate', value: '99%', icon: <ShieldCheck className="text-blue-600" />, change: 'Industry leading' },
  ];

  const features = [
    {
      icon: <Brain className="w-8 h-8 text-purple-600" />,
      title: "AI-Powered Learning",
      description: "Personalized study plans powered by advanced AI to match your learning style."
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Exam-Focused Curriculum",
      description: "Strategic preparation designed specifically for board exam success."
    },
    {
      icon: <Users className="w-8 h-8 text-emerald-600" />,
      title: "Expert Mentorship",
      description: "Learn from PhD faculty with decades of teaching experience."
    },
    {
      icon: <Zap className="w-8 h-8 text-amber-600" />,
      title: "Fast Results",
      description: "See measurable improvement in grades within the first month."
    }
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-slate-900 via-slate-900 to-blue-900 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <img 
            src="https://images.unsplash.com/photo-1523050335392-9bef867a0578?q=80&w=2070&auto=format&fit=crop" 
            alt="Academy Background" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-4xl space-y-8">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 px-5 py-2 rounded-full border border-blue-500/30 text-sm font-semibold backdrop-blur-sm">
              <GraduationCap size={18} />
              <span>Elite 9th-12th Grade Excellence</span>
              <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs ml-2">New Sessions</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight">
              Master Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500">
                Board Exams
              </span>{' '}
              with Confidence
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl">
              From Physics and Chemistry to IT and Humanities, we provide the most comprehensive 
              <span className="text-white font-semibold"> 9th to 12th grade </span> 
              education to prepare you for a brilliant future.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
              <Link 
                to="/courses" 
                className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-2xl shadow-blue-600/40 hover:shadow-blue-600/60 hover:-translate-y-1 flex items-center justify-center"
              >
                Explore Subjects 
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={22} />
              </Link>
              <Link 
                to="/admissions" 
                className="group bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all hover:-translate-y-1 flex items-center justify-center"
              >
                <Play size={20} className="mr-3 fill-white" />
                Watch Demo
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="pt-12 flex flex-wrap items-center gap-8 text-slate-400">
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={20} className="text-emerald-500" />
                <span className="text-sm font-medium">Verified Results</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={20} className="text-emerald-500" />
                <span className="text-sm font-medium">Expert Faculty</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={20} className="text-emerald-500" />
                <span className="text-sm font-medium">Flexible Learning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Overlapping */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-gradient-to-br from-white to-slate-50 p-10 rounded-3xl shadow-2xl shadow-slate-200/50 -mt-32 relative z-20 border border-white">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-3 border-r last:border-0 border-slate-100 px-4 py-2">
              <div className="flex justify-center">{stat.icon}</div>
              <div className="text-4xl font-black text-slate-900">{stat.value}</div>
              <div className="text-sm font-bold text-slate-600 uppercase tracking-wide">{stat.label}</div>
              <div className="text-xs text-emerald-600 font-semibold">{stat.change}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Why Choose Global Academy?</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">We combine cutting-edge technology with proven teaching methodologies.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-500 hover:-translate-y-2">
              <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Tracks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Our Academic Pathways</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Specialized tracks for 9th-12th grade students to excel in their chosen fields.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { 
              title: "Pre-Medical", 
              desc: "Intensive focus on Biology, Chemistry, and Physics for future healthcare professionals.",
              icon: <FlaskConical className="w-12 h-12 mb-6 text-rose-500" />,
              bg: "bg-gradient-to-br from-rose-50 to-rose-100/50",
              color: "rose",
              subjects: ["Biology", "Chemistry", "Physics"]
            },
            { 
              title: "Pre-Engineering", 
              desc: "Advanced Mathematics, Physics, and Chemistry tracks for aspiring engineers.",
              icon: <Calculator className="w-12 h-12 mb-6 text-blue-500" />,
              bg: "bg-gradient-to-br from-blue-50 to-blue-100/50",
              color: "blue",
              subjects: ["Mathematics", "Physics", "Chemistry"]
            },
            { 
              title: "ICS & IT Section", 
              desc: "Mastering Computer Science, IT, and Modern Programming alongside core academics.",
              icon: <BookOpen className="w-12 h-12 mb-6 text-emerald-500" />,
              bg: "bg-gradient-to-br from-emerald-50 to-emerald-100/50",
              color: "emerald",
              subjects: ["Computer Science", "IT", "Programming"]
            }
          ].map((track, idx) => (
            <div key={idx} className={`${track.bg} p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden`}>
              <div className={`absolute -right-10 -top-10 w-40 h-40 bg-${track.color}-200/30 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`}></div>
              <div className="relative z-10">
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  {track.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{track.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">{track.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {track.subjects.map((subject, sIdx) => (
                    <span key={sIdx} className="bg-white/80 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-slate-700">
                      {subject}
                    </span>
                  ))}
                </div>
                
                <Link to="/courses" className="inline-flex items-center text-slate-900 font-bold hover:text-blue-600 transition-colors group/link">
                  View Curriculum 
                  <ArrowRight size={18} className="ml-2 group-hover/link:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">Core Subjects We Offer</h2>
              <p className="text-slate-500">Comprehensive coverage across all major disciplines</p>
            </div>
            <Link to="/courses" className="group text-blue-600 font-bold hover:underline mt-4 md:mt-0 flex items-center">
              Browse All Subject Modules
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Physics", "Chemistry", "Biology", "Mathematics", "English", "Computer Science", "Pak Studies", "Islamiat"].map((subject, idx) => (
              <div key={idx} className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <Book size={22} strokeWidth={2.5} />
                </div>
                <span className="font-bold text-slate-800 text-lg">{subject}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-white">Ready to Start Your Journey?</h2>
            <p className="text-xl text-blue-100">Join thousands of successful students who have transformed their academic performance with Global Academy.</p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center pt-4">
              <Link 
                to="/admissions" 
                className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-2xl hover:-translate-y-1"
              >
                Apply Now - Free Consultation
              </Link>
              <Link 
                to="/contact" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
              >
                Talk to Counselor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
