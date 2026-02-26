import sandals from "./assets/products/sandals.jpeg";
import crocs from "./assets/products/crocs.jpeg";
import shoes from "./assets/products/shoes.jpeg";
import chappal from "./assets/products/chappal.jpeg";

import shopInside from "./assets/products/shop.jpeg";
import shopOutside from "./assets/products/shopOutside.jpeg";
export default function App() {

  const products = [
    { name: "Sport Sandals", img: sandals },
    { name: "Crocs Style", img: crocs },
    { name: "Running Shoes", img: shoes },
    { name: "Leather Chappal", img: chappal },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
              KS
            </div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
              Karan Footwear Shop
            </h1>
          </div>

          <div className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#" className="hover:text-gray-600">Home</a>
            <a href="#" className="hover:text-gray-600">Products</a>
            <a href="#" className="hover:text-gray-600">About</a>
            <a href="#" className="hover:text-gray-600">Contact</a>
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-r from-gray-100 to-gray-200 text-center py-14 sm:py-20 px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
          Quality Footwear & Handmade Chappals
        </h2>

        <p className="mt-4 text-gray-700 text-sm sm:text-base">
          Men • Women • Handmade • Belts • Accessories
        </p>

        <a
          href="https://wa.me/919686054086"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-2xl hover:scale-105 transition duration-300"
        >
          WhatsApp Us
        </a>
      </section>

      {/* ================= SHOP PHOTOS ================= */}
      <section className="py-10 px-4 bg-white">
        <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8">
          Our Shop
        </h3>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <img
            src={shopInside}
            alt="Shop Inside"
            className="w-full h-80 object-cover rounded-2xl shadow-md"
          />
          <img
            src={shopOutside}
            alt="Shop Outside"
            className="w-full h-80 object-cover rounded-2xl shadow-md"
          />
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section className="bg-gray-50 p-6 sm:p-8 md:p-12">
        <h3 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Our Products
        </h3>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {products.map((item) => (
            <div
              key={item.name}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-56 object-contain bg-white p-3 hover:scale-105 transition duration-300"
              />

              <div className="p-4 text-center">
                <h4 className="text-lg font-semibold">{item.name}</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Available at Karan Footwear Shop
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-12 px-4 text-center max-w-4xl mx-auto">
        <h3 className="text-2xl sm:text-3xl font-bold mb-4">
          About Karan Footwear Shop
        </h3>

        <p className="text-gray-600 leading-relaxed">
          We provide quality footwear, handmade chappals, belts and accessories
          at affordable prices. Our focus is comfort, durability and customer satisfaction.
        </p>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black text-white text-center p-6 mt-10">
        <p className="font-semibold">Karan Footwear Shop</p>
        <p className="text-gray-400 text-sm mt-1">
          Quality Footwear • Handmade Collection • Accessories
        </p>
      </footer>

      {/* ================= FLOATING WHATSAPP ================= */}
      <a
        href="https://wa.me/919686054086"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg hover:scale-110 transition duration-300"
      >
        WhatsApp
      </a>

    </div>
  );
}