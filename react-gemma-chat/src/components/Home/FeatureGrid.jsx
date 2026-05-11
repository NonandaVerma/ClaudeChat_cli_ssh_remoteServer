const features = [
  {
    title: "Local AI Models",
    desc: "Run Gemma and other models fully offline with Ollama.",
  },
  {
    title: "Claude Capabilities",
    desc: "Use skills, agents, and structured reasoning.",
  },
  {
    title: "Multi-User Ready",
    desc: "Shared runtime with isolated workspaces.",
  },
  {
    title: "Zero Cloud Dependency",
    desc: "Complete privacy and control.",
  },
  {
    title: "Fast & Lightweight",
    desc: "Optimized local execution.",
  },
  {
    title: "Developer First",
    desc: "Built for automation and extensibility.",
  },
];

const FeatureGrid = () => {
  return (
    <section className="px-6 pb-24 max-w-6xl mx-auto">

      <h2 className="text-2xl font-bold text-center mb-10">
        Built for power users
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            <h3 className="font-bold mb-2">{f.title}</h3>
            <p className="text-xs text-brand-medium">{f.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default FeatureGrid;