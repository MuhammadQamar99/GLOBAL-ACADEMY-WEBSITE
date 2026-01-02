
import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Award, ShieldCheck, ArrowRight, Play, Star, FlaskConical, Calculator, Book } from 'lucide-react';

const Home: React.FC = () => {
  const stats = [
    { label: 'Active Learners', value: '12,000+', icon: <Users className="text-blue-600" /> },
    { label: 'PhD Faculty', value: '85+', icon: <Award className="text-blue-600" /> },
    { label: 'Board Top 10s', value: '450+', icon: <Star className="text-blue-600" /> },
    { label: 'Success Rate', value: '99%', icon: <ShieldCheck className="text-blue-600" /> },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523050335392-9bef867a0578?q=80&w=2070&auto=format&fit=crop" 
            alt="Academy Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center space-x-2 bg-blue-600/20 text-blue-400 px-4 py-1.5 rounded-full border border-blue-500/30 text-sm font-medium">
              <BookOpen size={16} />
              <span>Elite 9th-12th Academic Coaching</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1]">
              Master Your <span className="text-blue-500">Board Exams</span> with Confidence
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
              From Physics and Chemistry to IT and Humanities, we provide the most comprehensive 9th to 12th grade education to prepare you for a brilliant future.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/courses" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center">
                Explore Subjects <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link to="/admissions" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center">
                Apply for 2024
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 -mt-24 relative z-20 border border-slate-100">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-2 border-r last:border-0 border-slate-100 px-4">
              <div className="flex justify-center">{stat.icon}</div>
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Tracks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Academic Pathways</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Specialized tracks for 9th-12th grade students to excel in their chosen fields.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { 
              title: "Pre-Medical", 
              desc: "Intensive focus on Biology, Chemistry, and Physics for future healthcare professionals.",
              icon: <FlaskConical className="w-10 h-10 mb-4 text-rose-500" />,
              bg: "bg-rose-50"
            },
            { 
              title: "Pre-Engineering", 
              desc: "Advanced Mathematics, Physics, and Chemistry tracks for aspiring engineers.",
              icon: <Calculator className="w-10 h-10 mb-4 text-blue-500" />,
              bg: "bg-blue-50"
            },
            { 
              title: "ICS & IT Section", 
              desc: "Mastering Computer Science, IT, and Modern Programming alongside core academics.",
              icon: <BookOpen className="w-10 h-10 mb-4 text-emerald-500" />,
              bg: "bg-emerald-50"
            }
          ].map((track, idx) => (
            <div key={idx} className={`${track.bg} p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 group`}>
              {track.icon}
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{track.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">{track.desc}</p>
              <Link to="/courses" className="inline-flex items-center text-slate-900 font-bold hover:text-blue-600 transition-colors">
                View Curriculum <ArrowRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Core Subjects We Offer</h2>
            <Link to="/courses" className="text-blue-600 font-bold hover:underline mt-4 md:mt-0">Browse All Subject Modules</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Physics", "Chemistry", "Biology", "Mathematics", "English", "Computer Science", "Pak Studies", "Islamiat"].map((subject, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors flex items-center space-x-4">
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-blue-600">
                  <Book size={20} />
                </div>
                <span className="font-bold text-slate-800">{subject}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
