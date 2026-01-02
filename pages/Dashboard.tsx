
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  LayoutDashboard, 
  BookOpen, 
  Clock, 
  TrendingUp, 
  Calendar,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const performanceData = [
  { name: 'Jan', score: 78, attendance: 90 },
  { name: 'Feb', score: 82, attendance: 95 },
  { name: 'Mar', score: 80, attendance: 88 },
  { name: 'Apr', score: 85, attendance: 92 },
  { name: 'May', score: 92, attendance: 98 },
  { name: 'Jun', score: 88, attendance: 94 },
];

const gradeDistribution = [
  { subject: 'Math', grade: 92 },
  { subject: 'Science', grade: 88 },
  { subject: 'History', grade: 75 },
  { subject: 'Eng', grade: 82 },
  { subject: 'Phys', grade: 95 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Welcome back, Alex!</h1>
            <p className="text-slate-500">Here's what's happening with your learning today.</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="bg-white p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 relative">
              <Calendar size={20} />
            </button>
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-600/20 flex items-center">
              View Schedule
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'GPA', value: '3.85', change: '+0.2', icon: <TrendingUp size={24} />, color: 'bg-blue-500' },
            { label: 'Courses', value: '6 Active', change: '2 Completed', icon: <BookOpen size={24} />, color: 'bg-emerald-500' },
            { label: 'Attendance', value: '94%', change: 'On track', icon: <Clock size={24} />, color: 'bg-amber-500' },
            { label: 'Tasks', value: '12 Left', change: '4 Urgent', icon: <AlertCircle size={24} />, color: 'bg-rose-500' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center space-x-4">
              <div className={`${stat.color} p-3 rounded-xl text-white`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-400 font-medium">{stat.change}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Charts */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-slate-900">Academic Progress</h3>
                <div className="flex items-center space-x-4 text-sm font-medium">
                  <span className="flex items-center"><div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div> Score</span>
                  <span className="flex items-center"><div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div> Attendance</span>
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} 
                    />
                    <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                    <Area type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={3} fillOpacity={0} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-8">Subject Distribution</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gradeDistribution}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none'}} />
                    <Bar dataKey="grade" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Sidebar Modules */}
          <div className="space-y-8">
            {/* Upcoming Deadlines */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Upcoming Deadlines</h3>
                <span className="text-xs font-bold text-blue-600 hover:underline cursor-pointer">View All</span>
              </div>
              <div className="space-y-4">
                {[
                  { title: 'Calculus Quiz', date: 'Tomorrow, 10:00 AM', category: 'Math', urgency: 'high' },
                  { title: 'Lab Report', date: 'Fri, 11:59 PM', category: 'Physics', urgency: 'medium' },
                  { title: 'Design Essay', date: 'Next Mon', category: 'Arts', urgency: 'low' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                    <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
                      item.urgency === 'high' ? 'bg-rose-500' : item.urgency === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}></div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.date} • {item.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-blue-600 p-6 rounded-2xl text-white">
              <h3 className="font-bold text-lg mb-2">Ready to grow?</h3>
              <p className="text-blue-100 text-sm mb-6">Based on your performance in Math, we recommend the Advanced Algebra bootcamp starting next week.</p>
              <button className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                Register Interest
              </button>
            </div>

            {/* Activity Feed */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-6">Recent Activity</h3>
              <div className="space-y-6">
                {[
                  { user: 'Dr. Sarah', action: 'graded your Physics Quiz', time: '2 hours ago' },
                  { user: 'System', action: 'Attendance marked for Monday', time: '4 hours ago' },
                  { user: 'Alex', action: 'You completed Topic 4 in Biology', time: 'Yesterday' },
                ].map((item, idx) => (
                  <div key={idx} className="flex space-x-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-600 text-xs font-bold">
                      {item.user[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        <span className="font-bold">{item.user}</span> {item.action}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
