import React, { useState, useEffect } from 'react';
import { Mic, Video, Zap, Phone, Play, Calendar, Moon, Sun, Sparkles, ArrowRight } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/1234567890?text=Hi! I\'m interested in launching my video podcast with VoiceNest.', '_blank');
  };

  const handleCalendlyClick = () => {
    window.open('https://calendly.com/voicenest', '_blank');
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark' : ''}`}>
      {/* Dark Mode Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={toggleDarkMode}
          className="group p-3 bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-full border border-white/20 dark:border-gray-700/50 hover:bg-white/20 dark:hover:bg-gray-700/50 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-400 group-hover:rotate-180 transition-transform duration-500" />
          ) : (
            <Moon className="w-5 h-5 text-slate-600 group-hover:rotate-12 transition-transform duration-300" />
          )}
        </button>
      </div>

      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-pink-400/30 rounded-full blur-2xl animate-bounce"></div>
        </div>
        
        <div className="absolute inset-0 bg-black/20 dark:bg-black/40"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 py-20 sm:py-28 lg:py-36">
          <div className="text-center">
            {/* Logo/Brand with Animation */}
            <div className="flex items-center justify-center mb-12 animate-fade-in-up">
              <div className="flex items-center space-x-4">
                <div className="relative p-4 bg-gradient-to-r from-teal-400 to-purple-500 rounded-2xl backdrop-blur-sm shadow-2xl group-hover:scale-110 transition-transform duration-300">
                  <Mic className="w-10 h-10 text-white animate-pulse" />
                  <div className="absolute -top-1 -right-1">
                    <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
                  </div>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
                  VoiceNest
                </h1>
              </div>
            </div>

            {/* Main Headline with Staggered Animation */}
            <div className="space-y-6 mb-12">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight animate-fade-in-up delay-200">
                Launch a Pro Video Podcast in{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-teal-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
                    5 Days
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-purple-400 rounded-full animate-pulse"></div>
                </span>
              </h2>

              <p className="text-xl sm:text-2xl text-slate-200 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed animate-fade-in-up delay-400">
                From concept to live show - we handle everything so you can focus on creating 
                <span className="text-teal-300 font-semibold"> amazing content</span>
              </p>
            </div>

            {/* CTA Buttons with Hover Animations */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up delay-600">
              <button
                onClick={handleWhatsAppClick}
                className="group relative flex items-center space-x-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-green-500/25 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
                <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300 relative z-10" />
                <span className="relative z-10">Start on WhatsApp</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
              </button>
              
              <button
                onClick={handleCalendlyClick}
                className="group flex items-center space-x-3 bg-white/10 hover:bg-white/20 backdrop-blur-lg text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 border-2 border-white/30 hover:border-white/50 shadow-xl"
              >
                <Calendar className="w-6 h-6 group-hover:bounce transition-transform duration-300" />
                <span>Book a Call</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Benefits Section */}
      <section className="py-20 sm:py-28 bg-slate-50 dark:bg-gray-900 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6 animate-fade-in-up">
              Why Choose VoiceNest?
            </h3>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto animate-fade-in-up delay-200">
              We take care of the technical complexity so you can focus on what matters most - your content
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Benefit 1 */}
            <div className="group text-center p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl dark:shadow-purple-500/10 transition-all duration-500 transform hover:-translate-y-3 animate-fade-in-up delay-300">
              <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-3xl mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Zap className="w-10 h-10 text-white" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-ping"></div>
              </div>
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Lightning Fast Setup</h4>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                From zero to professional video podcast in just 5 days. No technical headaches, no delays.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="group text-center p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl dark:shadow-purple-500/10 transition-all duration-500 transform hover:-translate-y-3 animate-fade-in-up delay-500">
              <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-3xl mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Video className="w-10 h-10 text-white" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Studio-Quality Production</h4>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Professional video & audio setup that rivals the biggest names in podcasting.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="group text-center p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl dark:shadow-purple-500/10 transition-all duration-500 transform hover:-translate-y-3 animate-fade-in-up delay-700">
              <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Mic className="w-10 h-10 text-white" />
                <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-400 rounded-full animate-bounce"></div>
              </div>
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Full-Service Management</h4>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                We handle editing, distribution, and promotion while you focus purely on creating content.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 sm:py-28 bg-white dark:bg-gray-800 transition-colors duration-500">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6 animate-fade-in-up">
              See It In Action
            </h3>
            <p className="text-xl text-slate-600 dark:text-slate-300 animate-fade-in-up delay-200">
              Watch our promotional video to see what VoiceNest can do for you
            </p>
          </div>

          <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 dark:from-gray-900 dark:to-black rounded-3xl overflow-hidden shadow-2xl group hover:shadow-3xl transition-all duration-500 animate-fade-in-up delay-400">
            <video 
              className="w-full aspect-video object-cover"
              controls
              poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 675'%3E%3Crect width='1200' height='675' fill='%23334155'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='48' font-family='system-ui'%3EVoiceNest Promo%3C/text%3E%3C/svg%3E"
            >
              <source src="/promo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-teal-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float-delayed"></div>
        </div>
        
        <div className="relative max-w-5xl mx-auto px-4 text-center">
          <h3 className="text-4xl sm:text-5xl font-bold text-white mb-8 animate-fade-in-up">
            Ready to Launch Your Video Podcast?
          </h3>
          <p className="text-xl text-slate-200 dark:text-slate-300 mb-12 max-w-3xl mx-auto animate-fade-in-up delay-200">
            Join successful podcasters who chose VoiceNest to bring their vision to life
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up delay-400">
            <button
              onClick={handleWhatsAppClick}
              className="group relative flex items-center space-x-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-12 py-6 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-green-500/25 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
              <Phone className="w-7 h-7 group-hover:rotate-12 transition-transform duration-300 relative z-10" />
              <span className="relative z-10">Get Started Now</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
            </button>
            
            <button
              onClick={handleCalendlyClick}
              className="group flex items-center space-x-4 bg-white/10 hover:bg-white/20 backdrop-blur-lg text-white px-12 py-6 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/30 hover:border-white/50 shadow-xl"
            >
              <Calendar className="w-7 h-7 group-hover:bounce transition-transform duration-300" />
              <span>Schedule Discovery Call</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 dark:bg-black transition-colors duration-500">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="p-3 bg-gradient-to-r from-teal-500 to-purple-600 rounded-xl shadow-lg">
              <Mic className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">VoiceNest</span>
          </div>
          <p className="text-slate-400 dark:text-slate-500 text-lg">© 2025 VoiceNest. Turning voices into professional video podcasts.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;