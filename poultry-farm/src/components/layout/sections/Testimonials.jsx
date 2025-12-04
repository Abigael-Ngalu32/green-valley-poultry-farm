export default function Testimonials() {
  return (
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-4xl font-bold mb-10">What Customers Say</h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded shadow">
          <p className="italic">"Best eggs I’ve ever tasted!"</p>
          <h4 className="text-green-700 font-bold mt-2">— Sarah L.</h4>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="italic">"Healthy birds and great service."</p>
          <h4 className="text-green-700 font-bold mt-2">— Mike O.</h4>
        </div>
      </div>
    </div>
  );
}