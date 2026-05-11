const LoadingScreen = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-ui-window-bg) text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-white/20 border-t-brand-orange rounded-full animate-spin"></div>
        <p className="text-xs text-brand-medium">
          Initializing AI runtime...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;