"use client";

export default function DocsDashboard() {
  return (
    <div className="w-full h-full p-6 lg:p-10 overflow-y-auto custom-scrollbar flex flex-col items-center">
      
      <div className="text-center mt-4 mb-8 max-w-2xl">
        <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">
          How To Not Anger Python 🐍
        </h2>
        <p className="text-white/60 text-sm mt-3 font-mono leading-relaxed">
          The ultimate survival guide for absolute beginners. No dry documentation. No terrifying jargon. Just vibes, mental models, and interactive mini-practices to keep the compiler happy.
        </p>
      </div>

      <div className="w-full max-w-3xl glass-panel p-10 rounded-3xl flex flex-col items-center justify-center text-center border border-fuchsia-500/20 shadow-[0_0_30px_rgba(217,70,239,0.1)] relative overflow-hidden group mt-4">
        
        {/* Decorative background blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-fuchsia-600/20 blur-[60px] rounded-full z-0 group-hover:bg-fuchsia-500/30 transition-colors duration-700" />
        
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="text-6xl animate-bounce drop-shadow-lg">📜</div>
          <h3 className="text-xl font-bold text-white">The Scrolls Are Being Written</h3>
          <p className="text-white/50 text-sm max-w-md leading-relaxed">
            Pyaara is currently translating ancient Python Traceback curses into readable human language. 
            <br/><br/>
            <span className="text-fuchsia-400 font-bold tracking-widest uppercase text-[10px]">
              Coming soon ✨
            </span>
          </p>
        </div>
      </div>
      
    </div>
  );
}