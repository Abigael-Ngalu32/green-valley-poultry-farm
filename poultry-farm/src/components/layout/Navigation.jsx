export default function Navigation() {
  return (
    <header className="fixed top-0 w-full bg-white shadow z-50">
      <nav className="container mx-auto flex justify-between items-center py-4 px-4">
        <h1 className="text-2xl font-bold text-green-700">Green Valley Farm</h1>

        <ul className="hidden md:flex space-x-6 font-semibold">
          <li><a href="#hero" className="hover:text-green-600">Home</a></li>
          <li><a href="#about" className="hover:text-green-600">About</a></li>
          <li><a href="#features" className="hover:text-green-600">Features</a></li>
          <li><a href="#breeds" className="hover:text-green-600">Breeds</a></li>
          <li><a href="#stats" className="hover:text-green-600">Stats</a></li>
          <li><a href="#newsletter" className="hover:text-green-600">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}