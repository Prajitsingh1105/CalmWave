import React, { useState } from 'react';
import { 
  Menu, X, Heart, Shield, Users, BookOpen, 
  Gamepad2, Activity, MapPin, Video, MessageSquare, 
  Plus, Search, Headphones, Mic, Clock, Zap, 
  PlayCircle, Book, LayoutDashboard, Share2,
  ArrowUpRight, Trophy, Target, Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-wave-soft font-sans text-slate-800 selection:bg-wave-green/30">
      {/* --- NAVIGATION --- */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-wave-green/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-wave-green rounded-full flex items-center justify-center">
              <Activity className="text-wave-blue" />
            </div>
            <span className="text-2xl font-bold text-wave-blue tracking-tight uppercase">CalmWave</span>
          </div>
          
          <div className="hidden md:flex gap-8 font-medium text-slate-600">
            {['Therapy', 'Trackers', 'Community', 'Library', 'Games'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-wave-green transition-colors">{item}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-wave-blue font-semibold hover:opacity-70 transition-opacity">Log In</button>
            <button className="bg-wave-blue text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-wave-blue/20 transition-all">
              Join Membership
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative py-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="inline-block bg-wave-green/20 text-wave-blue px-4 py-1 rounded-full text-sm font-bold mb-6">
              #1 Mental Health Platform in India
            </div>
            <h1 className="text-6xl font-extrabold text-wave-blue leading-tight mb-6">
              A Comprehensive <br/><span className="text-wave-green underline decoration-wave-blue/10">Mental Health</span> App
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
              Empowering preventive care through real-time monitoring, expert guidance, and a supportive community for holistic well-being.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-wave-green text-wave-blue px-8 py-4 rounded-2xl font-bold shadow-xl shadow-wave-green/30 hover:-translate-y-1 transition-transform">
                Get Started Free
              </button>
              <button className="bg-white text-wave-blue border-2 border-wave-blue/10 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Explore Features
              </button>
            </div>
          </motion.div>

          {/* Interactive Mobile Mockup */}
          <div className="relative flex justify-center">
             <div className="w-72 h-[580px] bg-slate-900 rounded-[3rem] border-[12px] border-slate-800 shadow-2xl overflow-hidden relative z-10">
                <div className="bg-gradient-to-b from-wave-green to-white p-6 h-full">
                   <div className="flex justify-between items-center mb-8">
                      <Menu className="text-wave-blue" size={20}/>
                      <div className="w-10 h-10 rounded-full border-2 border-white shadow-sm overflow-hidden bg-slate-200" />
                   </div>
                   <div className="space-y-4">
                      {['Online Therapy', 'Offline Therapy', 'Health Trackers', 'Resource Library'].map(item => (
                        <div key={item} className="bg-white/60 backdrop-blur p-4 rounded-2xl text-[11px] font-bold text-wave-blue shadow-sm border border-white/50">
                          {item.toUpperCase()}
                        </div>
                      ))}
                      <div className="mt-8 p-4 bg-wave-blue rounded-2xl text-white">
                        <p className="text-[10px] opacity-70">Stress Level</p>
                        <p className="text-lg font-bold">Moderate</p>
                      </div>
                   </div>
                </div>
             </div>
             <div className="absolute -top-20 -right-20 w-80 h-80 bg-wave-green/20 rounded-full blur-3xl" />
             <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-wave-blue/10 rounded-full blur-3xl" />
          </div>
        </div>
      </header>

      {/* --- STATS SECTION --- */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="p-4">
            <h3 className="text-5xl font-extrabold text-wave-green mb-3">15%</h3>
            <p className="text-slate-500 font-medium">Indians suffering from mental health issues</p>
          </div>
          <div className="p-4 border-y md:border-y-0 md:border-x border-slate-100">
            <h3 className="text-5xl font-extrabold text-wave-blue mb-3">85%</h3>
            <p className="text-slate-500 font-medium">Treatment gap for depression nationwide</p>
          </div>
          <div className="p-4">
            <h3 className="text-5xl font-extrabold text-red-400 mb-3">40%</h3>
            <p className="text-slate-500 font-medium">Women experiencing stress disorders</p>
          </div>
        </div>
      </section>

      {/* --- THERAPY MODULES --- */}
      <section id="therapy" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-wave-blue mb-4">Therapy Tailored to You</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Connecting you to licensed professionals through video, voice, or in-person sessions.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Online Therapy Card */}
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-50 hover:border-wave-green transition-all group">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Video className="text-blue-600" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-wave-blue uppercase tracking-tight">Online Therapy</h3>
            <ul className="space-y-4 text-slate-600 mb-8">
              <li className="flex items-start gap-3">
                <span className="text-wave-green font-bold">✓</span> 
                <span>Convenient access from anywhere, anytime</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-wave-green font-bold">✓</span> 
                <span>Text, audio, and video communication options</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-wave-green font-bold">✓</span> 
                <span>Ensures anonymity and privacy for sensitive discussions</span>
              </li>
            </ul>
            <button className="text-wave-blue font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
              Connect with Experts <ArrowUpRight size={20}/>
            </button>
          </div>

          {/* Offline Therapy Card */}
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-50 hover:border-wave-green transition-all group">
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <MapPin className="text-green-600" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-wave-blue uppercase tracking-tight">Offline Therapy</h3>
            <ul className="space-y-4 text-slate-600 mb-8">
              <li className="flex items-start gap-3">
                <span className="text-wave-green font-bold">✓</span> 
                <span>Scores above 7 prompt offline therapy suggestions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-wave-green font-bold">✓</span> 
                <span>Recommends therapists near your location for convenience</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-wave-green font-bold">✓</span> 
                <span>Personalized assessment identifies your specific needs</span>
              </li>
            </ul>
            <button className="text-wave-blue font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
              Locate a Therapist <ArrowUpRight size={20}/>
            </button>
          </div>
        </div>
      </section>

      {/* --- HEALTH TRACKER SECTION --- */}
      <section id="trackers" className="py-24 px-4 bg-wave-soft">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-wave-blue mb-6">Mental Health Tracker</h2>
            <div className="space-y-6">
              <p className="text-slate-600 text-lg leading-relaxed">
                Real-time monitoring tracks heart rate, stress levels, and sleep patterns. 
                The system detects early warning signs to avoid potential issues.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { t: 'Holistic Insights', d: 'Physical and mental overview' },
                  { t: 'Immediate Alerts', d: 'Notifies significant deviations' }
                ].map(item => (
                  <div key={item.t} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h5 className="font-bold text-wave-blue mb-1">{item.t}</h5>
                    <p className="text-xs text-slate-500">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[3.5rem] shadow-2xl border border-white relative">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-extrabold text-wave-blue uppercase">Your Report</h3>
              <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-tighter">Live Updates</span>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Heart Rate', value: '72 BPM', icon: <Heart className="text-red-500"/>, color: 'bg-red-50' },
                { label: 'Stress', value: 'Moderate', icon: <Zap className="text-yellow-500"/>, color: 'bg-yellow-50' },
                { label: 'Sleep', value: '7.5 Hrs', icon: <Clock className="text-blue-500"/>, color: 'bg-blue-50' },
                { label: 'Mood', value: 'Calm', icon: <Activity className="text-green-500"/>, color: 'bg-green-50' }
              ].map((stat) => (
                <div key={stat.label} className={`${stat.color} p-6 rounded-[2.5rem] hover:scale-105 transition-transform cursor-default border border-transparent hover:border-white shadow-sm`}>
                  <div className="mb-4 bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">{stat.icon}</div>
                  <div className="text-2xl font-black text-slate-800 tracking-tight">{stat.value}</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- RESOURCE LIBRARY SECTION --- */}
      <section id="library" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold text-wave-blue">Resource Library</h2>
              <p className="text-slate-500 mt-2">Curated content for your mental growth and relaxation.</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-8 md:mt-0">
              {[
                { icon: <Book size={16}/>, label: 'Offline Books' },
                { icon: <Search size={16}/>, label: 'Online Books' },
                { icon: <Headphones size={16}/>, label: 'Audiobooks' },
                { icon: <Mic size={16}/>, label: 'Podcasts' }
              ].map(c => (
                <button key={c.label} className="flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-slate-100 text-sm font-bold text-slate-600 hover:border-wave-green hover:text-wave-blue transition-all">
                  {c.icon} {c.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {[
              { title: "Atomic Habits", type: "Offline", color: "bg-orange-100" },
              { title: "Mindset", type: "Online", color: "bg-blue-100" },
              { title: "The Power of Now", type: "Online", color: "bg-green-100" },
              { title: "Calm Waters", type: "Game", color: "bg-cyan-100" },
              { title: "Daily Challenges", type: "Active", color: "bg-purple-100" }
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className={`aspect-[3/4] rounded-[2rem] ${item.color} overflow-hidden mb-5 shadow-sm group-hover:shadow-2xl transition-all flex items-center justify-center p-8`}>
                   <BookOpen size={48} className="text-slate-800/20 group-hover:scale-125 transition-transform" />
                </div>
                <h4 className="font-bold text-wave-blue text-lg leading-tight group-hover:text-wave-green transition-colors">{item.title}</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">{item.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- COMMUNITY SUPPORT --- */}
      <section id="community" className="py-24 px-4 bg-wave-soft">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-wave-blue mb-4">Community Support</h2>
            <p className="text-slate-500">Peer connection to interact and share experiences safely.</p>
          </div>
          
          <div className="space-y-6">
            {[
              { u: "Astha", c: "Is it free? if not, does it fit within my budget?", t: "1 hour ago" },
              { u: "Pranjal", c: "What is the goal of treatment? How will my progress be monitored?", t: "3 hours ago" },
              { u: "Rahul", c: "What are some thoughts or conflicts you'd least like to talk about?", t: "4 hours ago" }
            ].map((post, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-wave-green/20 flex items-center justify-center font-bold text-wave-blue">
                    {post.u[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-wave-blue">{post.u}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{post.t}</p>
                  </div>
                </div>
                <p className="text-slate-700 text-lg mb-6 leading-relaxed italic">"{post.c}"</p>
                <div className="flex gap-8 text-xs font-black text-slate-400 uppercase tracking-tighter">
                  <button className="flex items-center gap-2 hover:text-wave-green transition-colors">
                    <Heart size={14}/> React
                  </button>
                  <button className="flex items-center gap-2 hover:text-wave-green transition-colors">
                    <MessageSquare size={14}/> Comment
                  </button>
                  <button className="flex items-center gap-2 hover:text-wave-green transition-colors">
                    <Share2 size={14}/> Share
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-wave-blue p-10 rounded-[3rem] mt-16 flex flex-col md:flex-row items-center justify-between gap-8 text-white shadow-2xl">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold mb-2">Share Your Experiences</h3>
              <p className="opacity-70 max-w-sm">Fosters a safe space for encouragement and understanding.</p>
            </div>
            <button className="bg-wave-green text-wave-blue px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform flex items-center gap-3">
              <MessageSquare size={24}/> START POST
            </button>
          </div>
        </div>
      </section>

      {/* --- REVENUE MODEL --- */}
      <section className="bg-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-wave-blue mb-4">Membership Plans</h2>
            <p className="text-slate-500">Tiered plans offering therapy sessions, trackers, and insights.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               { n: 'Basic', p: '399', f: ['All basic features', 'Offline directory'] },
               { n: 'Plus', p: '599', f: ['Webinars & Workshops', 'Therapy plans'] },
               { n: 'Pro', p: '799', f: ['Personalized therapy', 'Expert referrals'] },
               { n: 'Elite', p: '999', f: ['Advanced tracking', 'Corporate solutions'] }
             ].map((plan) => (
               <div key={plan.n} className="group p-8 rounded-[2.5rem] border-2 border-slate-50 hover:border-wave-green hover:bg-slate-50/50 transition-all text-center">
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">{plan.n}</h4>
                  <div className="text-4xl font-black text-wave-blue mb-8">₹{plan.p}/-</div>
                  <ul className="space-y-4 text-sm text-slate-500 mb-10 text-left">
                    {plan.f.map(f => <li key={f} className="flex gap-3"><Plus size={16} className="text-wave-green flex-shrink-0"/> {f}</li>)}
                  </ul>
                  <button className="w-full py-4 bg-wave-blue text-white rounded-2xl font-bold hover:shadow-xl transition-shadow group-hover:bg-wave-green group-hover:text-wave-blue">
                    Select Plan
                  </button>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER / VISION --- */}
      <footer className="py-24 bg-wave-blue text-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-extrabold mb-8 uppercase tracking-tight">Our Vision</h2>
            <ul className="space-y-6 opacity-80">
              <li className="flex gap-4">
                <span className="w-6 h-6 rounded-full bg-wave-green text-wave-blue flex items-center justify-center font-bold text-xs">1</span>
                <span>Ensure quality mental health support regardless of location or finance.</span>
              </li>
              <li className="flex gap-4">
                <span className="w-6 h-6 rounded-full bg-wave-green text-wave-blue flex items-center justify-center font-bold text-xs">2</span>
                <span>Deliver innovative, technology-driven solutions nationwide.</span>
              </li>
              <li className="flex gap-4">
                <span className="w-6 h-6 rounded-full bg-wave-green text-wave-blue flex items-center justify-center font-bold text-xs">3</span>
                <span>Foster peer networks to reduce stigma and promote growth.</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-center md:items-end justify-between">
            <div className="text-center md:text-right">
              <h4 className="text-wave-green font-black mb-6 uppercase tracking-widest">Presented By</h4>
              <div className=" text-sm opacity-60">
                
                <p>Harsh Gautam</p>
              </div>
            </div>
            <div className="mt-12 text-[10px] font-bold opacity-30 tracking-[0.2em] uppercase">
              © 2026 CalmWave Comprehensive Mental Health App
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;