export default function ProductShowcase() {
  const products = [
    {
      title: "Fresh Eggs",
      image: "https://images.unsplash.com/photo-1589923158776-c7f584be76c3",
      desc: "Daily hand-collected organic eggs.",
    },
    {
      title: "Broiler Chickens",
      image: "https://images.unsplash.com/photo-1559054663-e8d2323b0f0a",
      desc: "Healthy meat birds raised naturally.",
    },
    {
      title: "Organic Feed",
      image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30",
      desc: "Made from farm-grown grains.",
    },
  ];

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-center mb-12">Our Products</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {products.map((p) => (
          <div key={p.title} className="bg-white rounded shadow overflow-hidden">
            <img src={p.image} className="w-full h-56 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}