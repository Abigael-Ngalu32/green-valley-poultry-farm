import Navigation from "./components/layout/Navigation";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Features from "./components/sections/Features";
import ProductShowcase from "./components/sections/ProductShowcase";
import ChickenBreeds from "./components/sections/ChickenBreeds";
import Stats from "./components/sections/Stats";
import Testimonials from "./components/sections/Testimonials";
import Newsletter from "./components/sections/Newsletter";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      <main className="flex-grow mt-20">
        <section id="hero"><Hero /></section>
        <section id="about" className="py-16"><About /></section>
        <section id="features" className="py-16 bg-white"><Features /></section>
        <section id="products" className="py-16 bg-gray-100"><ProductShowcase /></section>
        <section id="breeds" className="py-16 bg-white"><ChickenBreeds /></section>
        <section id="stats" className="py-16 bg-gray-100"><Stats /></section>
        <section id="testimonials" className="py-16 bg-white"><Testimonials /></section>
        <section id="newsletter" className="py-16 bg-gray-100"><Newsletter /></section>
      </main>

      <Footer />
    </div>
  );
}