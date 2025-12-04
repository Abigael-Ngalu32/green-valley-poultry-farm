export default function Newsletter() {
  return (
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
      <p className="text-gray-700 mb-6">Subscribe for farm updates.</p>

      <form className="max-w-lg mx-auto flex">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-grow border p-3 rounded-l"
        />
        <button className="bg-green-600 text-white px-6 rounded-r hover:bg-green-700">
          Subscribe
        </button>
      </form>
    </div>
  );
}
