import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  BookOpen, 
  Users, 
  GraduationCap, 
  LayoutDashboard, 
  Mail, 
  Info,
  ChevronRight,
  Bell,
  Search,
  MessageSquare,
  Globe,
  Award,
  BookMarked,
  ArrowRight,
  Sparkles
} from 'lucide-react';

import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Admissions from './pages/Admissions';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';
import StudyAssistant from './components/StudyAssistant';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navItems = [
    { label: 'Home', path: '/', icon: <Globe size={18} /> },
    { label: 'About', path: '/about', icon: <Info size={18} /> },
    { label: 'Courses', path: '/courses', icon: <BookOpen size={18} /> },
    { label: 'Admissions', path: '/admissions', icon: <Award size={18} /> },
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Contact', path: '/contact', icon: <Mail size={18} /> },
  ];
  
  return (
    <nav className={`bg-white/90 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? 'shadow-lg shadow-slate-200/50 border-b border-slate-200/50' : 'border-b border-slate-200/30'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2.5 rounded-xl text-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg shadow-blue-600/30">
              <GraduationCap size={26} strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-800 tracking-tight block leading-none">GLOBAL</span>
              <span className="text-sm font-bold text-blue-600 tracking-widest uppercase">Academy</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-1 items-center">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-lg group ${
                  location.pathname === item.path 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></div>
                )}
              </Link>
            ))}
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 hover:-translate-y-0.5 flex items-center space-x-2">
              <Sparkles size={16} />
              <span>Apply Now</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell size={20} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 py-4 px-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl text-base font-semibold transition-all ${
                location.pathname === item.path 
                  ? 'bg-gradient-to-r from-blue-50 to-blue-100/50 text-blue-600 border border-blue-200' 
                  : 'text-slate-600 hover:bg-slate-50 border border-transparent'
              }`}
            >
              <div className={`${location.pathname === item.path ? 'text-blue-600' : 'text-slate-400'}`}>
                {item.icon}
              </div>
              <span>{item.label}</span>
              {location.pathname === item.path && (
                <ChevronRight size={16} className="ml-auto text-blue-600" />
              )}
            </Link>
          ))}
          <div className="pt-4 px-2">
            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-3.5 rounded-xl text-center font-bold shadow-lg shadow-blue-600/30">
              Apply for 2024
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-xl">
                <GraduationCap className="text-white" size={28} />
              </div>
              <span className="text-xl font-extrabold text-white">GLOBAL ACADEMY</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering students worldwide through innovative education, expert guidance, and a community dedicated to lifelong learning.
            </p>
            <div className="flex space-x-3 pt-2">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Globe size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center">
              <BookMarked className="mr-2 text-blue-500" size={20} />
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {['Home', 'About Us', 'Our Courses', 'Admissions', 'Student Portal'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-blue-400 transition-colors flex items-center group">
                    <ChevronRight size={14} className="mr-2 text-slate-600 group-hover:text-blue-500" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center">
              <Award className="mr-2 text-blue-500" size={20} />
              Resources
            </h4>
            <ul className="space-y-3 text-sm">
              {['Help Center', 'Library', 'Career Services', 'Scholarships', 'Events'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-blue-400 transition-colors flex items-center group">
                    <ChevronRight size={14} className="mr-2 text-slate-600 group-hover:text-blue-500" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center">
              <Mail className="mr-2 text-blue-500" size={20} />
              Newsletter
            </h4>
            <p className="text-sm mb-4 text-slate-400">Subscribe for academy updates and news.</p>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
              <button className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Global Academy International. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-slate-500">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <StudyAssistant />
      </div>
    </Router>
  );
};

export default App;
