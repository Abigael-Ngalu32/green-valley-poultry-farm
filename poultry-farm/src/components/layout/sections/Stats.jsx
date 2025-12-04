export default function Stats() {
  const stats = [
    { label: "Years in Business", value: "20+" },
    { label: "Healthy Birds", value: "12K" },
    { label: "Eggs Produced Daily", value: "5K+" },
    { label: "Customer Satisfaction", value: "98%" },
  ];

  return (
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-4xl font-bold mb-10">Our Farm in Numbers</h2>

      <div className="grid md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-5xl font-bold text-green-700">{s.value}</p>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}