export default function App() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          <h1 className="text-3xl font-bold text-red-600">SANJAY KOTHAPALLY</h1>
          <nav>
            <ul className="flex gap-8 text-lg font-medium">
              <li><a href="#home" className="hover:text-red-500">Home</a></li>
              <li><a href="#projects" className="hover:text-red-500">Projects</a></li>
              <li><a href="#about" className="hover:text-red-500">About</a></li>
              <li><a href="#contact" className="hover:text-red-500">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://wallpaperaccess.com/full/2703652.png')" }}
      >
        <div className="bg-black/60 w-full h-full flex flex-col justify-center px-10 md:px-20">
          <h1 className="text-5xl md:text-7xl font-extrabold max-w-3xl leading-tight">
            Welcome to My Developer Showcase
          </h1>
          <p className="mt-6 text-lg md:text-2xl max-w-xl opacity-90">
            A Netflix-inspired modern portfolio showcasing my skills, projects, and creativity.
          </p>
          <button className="mt-8 bg-red-600 px-8 py-3 text-lg rounded-md hover:bg-red-700 w-fit">
            Explore Projects
          </button>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">My Projects Include</h2>

        <div className="overflow-x-auto whitespace-nowrap space-x-6 pb-4 flex">
          {[
            { id: 1, title: "Healthcare Analytics Dashboard", img: require('./assets/hospital.png') },
            { id: 2, title: "AI-Powered Chatbot", img: require('./assets/chat.webp') },
            { id: 3, title: "Secure Banking Web App", img: require('./assets/bank.png') },
          ].map((item) => (
            <div
              key={item.id}
              className="inline-block w-64 h-40 bg-gray-700 rounded-lg shadow-lg hover:scale-105 transition-transform cursor-pointer"
              onClick={() => window.open('https://example.com', '_blank')}
            >
              <div
                className="w-full h-full bg-cover bg-center rounded-lg flex items-end p-3"
                style={{ backgroundImage: `url(${item.img})` }}
              >
                <span className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
<section id="about" className="py-20 px-6 max-w-5xl mx-auto">
<h2 className="text-4xl font-bold text-red-600 mb-6">About Me</h2>
<p className="text-lg leading-relaxed opacity-90">
I am an Information Technology student with hands-on experience in AI/ML, full-stack development,
and data analytics. I enjoy building practical solutions—from secure web applications to NLP chatbots
and data-driven dashboards. Skilled in Java, Python, React, Power BI, and machine learning tools, I focus
on creating efficient and reliable systems. I have interned in AI/ML, working on real-world datasets and
improving model performance. I’m driven by continuous learning and enjoy contributing to impactful
technology projects.
</p>
</section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 max-w-xl mx-auto">
        <h2 className="text-4xl font-bold text-red-600 mb-10 text-center">Contact Me</h2>
        <form className="space-y-5">
          <input className="w-full p-3 bg-gray-800 rounded-md border border-gray-700" placeholder="Your Name" />
          <input className="w-full p-3 bg-gray-800 rounded-md border border-gray-700" placeholder="Email Address" />
          <textarea className="w-full p-3 bg-gray-800 rounded-md border border-gray-700" rows="5" placeholder="Your Message"></textarea>
          <button className="w-full bg-red-600 py-3 rounded-md font-semibold hover:bg-red-700 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-black text-gray-400 border-t border-gray-800">
        © 2025 Sanjay Kothapally | Designed by Sanjay
      </footer>
    </div>
  );
}
