export default function ChickenBreeds() {
  const breeds = ["Kuroiler", "Saso", "Layers"];

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-center mb-12">Chicken Breeds</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {breeds.map((b) => (
          <div key={b} className="p-6 bg-gray-50 rounded shadow text-center">
            <h3 className="text-2xl font-bold">{b}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}