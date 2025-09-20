const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-6">
          Welcome to Our Professional Website
        </h1>
        <p className="text-lg mb-8 text-gray-100">
          Built with Next.js 15 and Tailwind CSS for modern performance and
          design.
        </p>
        <a
          href="#"
          className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold shadow hover:bg-gray-200 transition"
        >
          Get Started
        </a>
      </div>
    </section>
  );
};

export default Hero;
