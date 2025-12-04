export default function Hero() {
  return (
    <div
      className="h-[90vh] bg-cover bg-center flex items-center justify-center text-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1569247611403-e2fcbf1b6b52')",
      }}
    >
      <div className="bg-black bg-opacity-50 p-10 rounded">
        <h2 className="text-5xl font-bold text-white">Fresh & Healthy Poultry</h2>
        <p className="text-gray-200 mt-4">
          Organic, natural, and raised with care.
        </p>
        <a
          href="#breeds"
          className="mt-6 inline-block bg-green-600 text-white px-8 py-3 rounded hover:bg-green-700 transition"
        >
          Explore Breeds
        </a>
      </div>
    </div>
  );
}