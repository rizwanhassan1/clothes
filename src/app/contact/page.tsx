const ContactPage = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div>
          <p className="text-lg text-gray-600 mb-6">
            Have questions or want to work with us? Get in touch and we’ll
            respond as soon as possible.
          </p>
          <ul className="space-y-4">
            <li>
              📍 <span className="text-gray-700">123 Business Street, Karachi</span>
            </li>
            <li>
              📧 <a href="mailto:info@mysite.com" className="text-blue-600 hover:underline">info@mysite.com</a>
            </li>
            <li>
              📞 <a href="tel:+923001234567" className="text-blue-600 hover:underline">+92 300 1234567</a>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <form className="bg-white p-6 rounded-2xl shadow-md space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <textarea
            rows={5}
            placeholder="Your Message"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;
