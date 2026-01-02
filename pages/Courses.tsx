
import React, { useState } from 'react';
import { Search, Filter, Star, Clock, User, ChevronRight, Book, Layers } from 'lucide-react';

const coursesData = [
  // 9th Grade
  { id: '9-phy', title: '9th Grade Physics: Basics of Mechanics', category: 'Science', subject: 'Physics', grade: '9th', rating: 4.8, image: 'https://images.unsplash.com/photo-1636466484292-713cf17d2371?q=80&w=400&auto=format&fit=crop' },
  { id: '9-chm', title: '9th Grade Chemistry: Atomic Structure', category: 'Science', subject: 'Chemistry', grade: '9th', rating: 4.9, image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?q=80&w=400&auto=format&fit=crop' },
  { id: '9-mat', title: '9th Grade Mathematics: Algebra & Sets', category: 'Mathematics', subject: 'Maths', grade: '9th', rating: 4.7, image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=400&auto=format&fit=crop' },
  
  // 10th Grade
  { id: '10-bio', title: '10th Grade Biology: Gaseous Exchange', category: 'Science', subject: 'Bio', grade: '10th', rating: 4.8, image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=400&auto=format&fit=crop' },
  { id: '10-cmp', title: '10th Grade Computer: C Language Basics', category: 'IT', subject: 'Computer', grade: '10th', rating: 5.0, image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=400&auto=format&fit=crop' },
  
  // 11th Grade (FSc Part 1)
  { id: '11-phy', title: '11th Grade Physics: Waves & Oscillations', category: 'Science', subject: 'Physics', grade: '11th', rating: 4.9, image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=400&auto=format&fit=crop' },
  { id: '11-eng', title: '11th Grade English: Poetry & Grammar', category: 'Humanities', subject: 'English', grade: '11th', rating: 4.6, image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=400&auto=format&fit=crop' },
  
  // 12th Grade (FSc Part 2)
  { id: '12-pak', title: '12th Grade Pak Studies: History & Geo', category: 'General', subject: 'Pak Studies', grade: '12th', rating: 4.7, image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=400&auto=format&fit=crop' },
  { id: '12-isl', title: '12th Grade Islamiat: Ethics & Society', category: 'General', subject: 'Islamiat', grade: '12th', rating: 4.8, image: 'https://images.unsplash.com/photo-1534001569337-56a390432c22?q=80&w=400&auto=format&fit=crop' },
  { id: '12-it', title: 'Advanced IT Section: Web & Data', category: 'IT', subject: 'Computer', grade: '12th', rating: 4.9, image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=400&auto=format&fit=crop' },
];

const Courses: React.FC = () => {
  const [activeGrade, setActiveGrade] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = coursesData.filter(course => {
    const matchesGrade = activeGrade === 'All' || course.grade === activeGrade;
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGrade && matchesCategory && matchesSearch;
  });

  const categories = ['All', 'Science', 'Mathematics', 'Humanities', 'IT', 'General'];
  const grades = ['All', '9th', '10th', '11th', '12th'];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Academic Curriculum</h1>
            <p className="text-slate-500">Comprehensive modules for 9th, 10th, 11th, and 12th grade board preparation.</p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search subjects (e.g. Physics)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Filters Grid */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center">
              <Layers size={14} className="mr-2" /> Select Grade:
            </span>
            <div className="flex flex-wrap gap-2">
              {grades.map((grade) => (
                <button
                  key={grade}
                  onClick={() => setActiveGrade(grade)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                    activeGrade === grade 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {grade}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center">
              <Filter size={14} className="mr-2" /> Category:
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                    activeCategory === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div key={course.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-300">
                <div className="h-56 relative overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                      {course.grade}
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-900 shadow-lg">
                      {course.subject}
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{course.category}</span>
                    <div className="flex items-center text-amber-500">
                      <Star size={14} fill="currentColor" />
                      <span className="text-sm font-bold ml-1 text-slate-700">{course.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-6 line-clamp-2 h-14 group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                    <button className="w-full bg-slate-900 text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-blue-600 transition-colors flex items-center justify-center">
                      View Study Material <ChevronRight size={16} className="ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-slate-100">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-slate-300" size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No subjects found</h3>
            <p className="text-slate-500">Try adjusting your grade or category filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
