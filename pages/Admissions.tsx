
import React from 'react';
import { ClipboardList, FileCheck, Users2, CalendarDays, CheckCircle2, ArrowRight } from 'lucide-react';

const Admissions: React.FC = () => {
  const steps = [
    { title: "Online Application", desc: "Complete our comprehensive online form highlighting your academic interests.", icon: <ClipboardList size={24} /> },
    { title: "Entrance Assessment", desc: "Showcase your problem-solving skills through our holistic online test.", icon: <FileCheck size={24} /> },
    { title: "Personal Interview", desc: "Meet with our faculty to discuss your goals and how we can support them.", icon: <Users2 size={24} /> },
    { title: "Enrollment Confirmed", desc: "Receive your offer letter and welcome package to join the cohort.", icon: <CheckCircle2 size={24} /> },
  ];

  return (
    <div className="pb-24">
      {/* Banner */}
      <section className="bg-blue-600 text-white py-24 px-4 text-center">
        <h1 className="text-5xl font-extrabold mb-6">Your Journey Begins Here</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto">Join the next generation of global leaders. Our admissions process is designed to find potential, not just grades.</p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-24">
        {/* Application Process */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">How to Apply</h2>
            <p className="text-slate-500 mt-2">A simple, four-step process to secure your spot.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative group">
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-1/2 w-full border-t-2 border-dashed border-slate-200 -z-10"></div>
                )}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 text-center hover:shadow-xl transition-all h-full">
                  <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {step.icon}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Requirements Grid */}
        <section className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Admission Requirements</h2>
            <p className="text-slate-400 mb-10 text-lg">We look for students who are curious, motivated, and ready to contribute to our diverse community.</p>
            <ul className="space-y-6">
              {[
                "High School Transcript or equivalent",
                "Two letters of recommendation",
                "Personal Statement (500 words)",
                "Portfolio of work (for Arts & Design tracks)",
                "English Proficiency Proof (if non-native)"
              ].map((req, idx) => (
                <li key={idx} className="flex items-center space-x-4">
                  <div className="bg-blue-600 p-1 rounded-full">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-slate-200 font-medium">{req}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/10">
            <h3 className="text-xl font-bold mb-8 flex items-center">
              <CalendarDays className="mr-3 text-blue-400" /> Key Dates for 2024
            </h3>
            <div className="space-y-6">
              {[
                { event: 'Application Opens', date: 'March 15, 2024' },
                { event: 'Early Decision Deadline', date: 'May 01, 2024' },
                { event: 'Regular Decision Deadline', date: 'July 15, 2024' },
                { event: 'Orientation Week', date: 'Sept 05, 2024' },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <span className="text-slate-300 font-medium">{item.event}</span>
                  <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-lg text-sm font-bold">{item.date}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 bg-white text-slate-900 py-4 rounded-xl font-bold flex items-center justify-center hover:bg-slate-100 transition-all">
              Start Application <ArrowRight className="ml-2" size={20} />
            </button>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Admissions FAQ</h2>
          <div className="space-y-4">
            {[
              { q: "Is there an application fee?", a: "Yes, a non-refundable $50 application fee is required to cover processing costs. Waiver forms are available for students with financial need." },
              { q: "Do you offer scholarships?", a: "Absolutely. Over 40% of our students receive some form of financial aid or merit-based scholarship." },
              { q: "Can I transfer credits from another academy?", a: "Yes, we evaluate transfer credits on a case-by-case basis. Generally, credits from accredited institutions are accepted." },
            ].map((item, idx) => (
              <details key={idx} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <summary className="p-6 cursor-pointer font-bold text-slate-900 flex justify-between items-center list-none select-none">
                  {item.q}
                  <ArrowRight size={20} className="group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Admissions;
