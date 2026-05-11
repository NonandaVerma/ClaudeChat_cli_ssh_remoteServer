const HeroSection = ({ onLaunch, onOpenChat }) => {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 z-10 relative">

      <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 tracking-tight">
        Your Local AI
        <br />
        <span className="text-brand-orange">Command Center</span>
      </h1>

      <p className="max-w-xl text-sm md:text-base text-brand-medium mb-8 leading-relaxed">
        Claude-style intelligence powered by local models like Gemma.
        Private. Fast. Fully controlled.
      </p>

      <div className="flex gap-4">

        <button
          onClick={onLaunch}
          className="px-8 py-4 bg-brand-orange text-brand-dark font-bold rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all"
        >
          Launch AI →
        </button>

        <button
          onClick={onOpenChat}
          className="px-8 py-4 border border-white/10 rounded-2xl text-sm hover:bg-white/5 transition"
        >
          Open Chat
        </button>

      </div>
    </section>
  );
};

export default HeroSection;