import Hero from "@/app/components/Hero";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We provide high-quality services with a focus on professionalism and
            innovation. Our solutions are tailored to meet your needs and help
            your business grow.
          </p>
        </div>
        <img
          src="/1.jpg"
          alt="Professional"
          className="rounded-2xl shadow-lg w-80 h-80 object-cover"
        />
      </section>
    </div>
  );
};

export default HomePage;
