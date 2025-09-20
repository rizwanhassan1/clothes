const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <p>© {new Date().getFullYear()} Rizwan Hassan. All rights reserved.</p>
        <p>Made with ❤️ using Next.js & Tailwind</p>
      </div>
    </footer>
  );
};

export default Footer;
