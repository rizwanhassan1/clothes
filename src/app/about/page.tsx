const AboutPage = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">About Us</h1>
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <p className="text-lg text-gray-600 leading-relaxed">
          We are a professional team passionate about building modern,
          responsive, and user-friendly websites. Our mission is to provide
          clients with high-quality digital solutions that enhance their online
          presence and deliver measurable results.
        </p>
        <img
          src="/2.jpg"
          alt="Our Team"
          className="rounded-2xl shadow-lg w-50 h-50 object-cover"
        />
      </div>
    </section>
  );
};

export default AboutPage;
