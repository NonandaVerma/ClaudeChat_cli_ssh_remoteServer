const LoadingIndicator = () => {
  return (

    <div className="flex items-center gap-3 px-4 py-2 bg-white/5 w-fit rounded-xl border border-white/10">
      <span className="text-[10px] font-bold text-brand-orange uppercase tracking-[0.2em] animate-pulse">
        Claude is thinking
      </span>

      <div className="flex gap-1.5">
        <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-bounce"></div>
      </div>
    </div>
  );
};

export default LoadingIndicator;