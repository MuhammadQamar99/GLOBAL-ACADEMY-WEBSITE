
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Globe, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h1 className="text-5xl font-extrabold text-slate-900 mb-6">Let's Connect</h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Have questions about our programs, admissions, or anything else? Our team is here to help you navigate your educational journey.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Mail />, label: "Email Us", val: "admissions@globalacademy.edu", sub: "Response within 24 hours" },
                { icon: <Phone />, label: "Call Us", val: "+1 (800) 555-GLOBAL", sub: "Mon-Fri, 9am - 6pm EST" },
                { icon: <MapPin />, label: "Visit Us", val: "123 Academic Way, Knowledge Park, NY 10001", sub: "Our main campus is open for tours" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-2xl text-blue-600 shadow-sm border border-slate-100">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-lg font-bold text-slate-900">{item.val}</p>
                    <p className="text-sm text-slate-500">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-slate-200">
              <p className="text-slate-900 font-bold mb-4">Follow our journey</p>
              <div className="flex space-x-4">
                {[<Facebook />, <Twitter />, <Linkedin />, <Instagram />].map((icon, idx) => (
                  <button key={idx} className="bg-white p-3 rounded-xl text-slate-600 hover:text-blue-600 hover:shadow-md transition-all border border-slate-100">
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="bg-emerald-100 text-emerald-600 p-6 rounded-full animate-bounce">
                  <Send size={48} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Message Sent!</h2>
                <p className="text-slate-600">Thank you for reaching out. An admissions counselor will contact you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Send us a message</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="john@example.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all">
                    <option>Admissions Inquiry</option>
                    <option>Course Information</option>
                    <option>Scholarship Question</option>
                    <option>Technical Support</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send size={20} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 h-[400px] bg-slate-200 rounded-[3rem] overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700 group">
          <img 
            src="https://picsum.photos/id/122/1600/800" 
            alt="Academy Location Map" 
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 flex items-center space-x-3 animate-bounce">
              <MapPin className="text-rose-500" fill="currentColor" size={24} />
              <span className="font-bold text-slate-900">Global Academy HQ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
