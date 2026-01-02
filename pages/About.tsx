
import React from 'react';
import { Target, Eye, Heart, Globe, UserCheck, ShieldCheck, GraduationCap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="space-y-24 py-16">
      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">Redefining <span className="text-blue-600">High School</span> Education</h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          At Global Academy, we specialize in the critical 9th through 12th-grade years. We understand that these four years define a student's career trajectory, and we are committed to providing the best academic foundation.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-6">
            <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl inline-block">
              <Target size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Our Mission</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              To provide conceptual clarity in Physics, Chemistry, Math, and IT, ensuring our 9th-12th grade students not only top their boards but also excel in competitive university entrance exams.
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-emerald-100 text-emerald-600 p-4 rounded-2xl inline-block">
              <GraduationCap size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Our Vision</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              To be the premier destination for secondary and higher secondary education, where technology and traditional academic excellence meet.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">Our Academic Pillars</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Conceptual Depth", desc: "Moving beyond rote learning to true understanding of subjects.", icon: <UserCheck /> },
            { title: "Board Readiness", desc: "Rigorous testing and past-paper analysis for all grades.", icon: <ShieldCheck /> },
            { title: "IT Proficiency", desc: "Integrating modern computing skills into core academics.", icon: <Globe /> },
            { title: "Character", desc: "Instilling ethics through Islamiat and Pak Studies modules.", icon: <Heart /> },
          ].map((val, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-200/60 hover:border-blue-300 transition-all text-center group">
              <div className="mx-auto w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm mb-6 group-hover:scale-110 transition-transform">
                {val.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{val.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
