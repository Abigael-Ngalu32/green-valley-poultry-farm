export default function Features() {
  const features = [
    { title: "Organic Feed", desc: "Natural grains and supplements." },
    { title: "Healthy Environment", desc: "Clean coops and fresh air." },
    { title: "High Production", desc: "Quality eggs and meat yield." },
  ];

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f) => (
          <div key={f.title} className="p-6 bg-gray-50 rounded shadow">
            <h3 className="text-2xl font-bold mb-2">{f.title}</h3>
            <p className="text-gray-700">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}