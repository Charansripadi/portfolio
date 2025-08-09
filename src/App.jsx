import React from "react";

function Header() {
  return (
    <header className="w-full bg-white/70 backdrop-blur-md sticky top-0 z-40 border-b">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 w-10 h-10 flex items-center justify-center text-white font-bold">
            CS
          </div>
          <div>
            <div className="text-sm font-semibold">Sri Charan Sripadi</div>
            <div className="text-xs text-slate-500">
              AI & Data Science • ML Engineer
            </div>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#projects" className="hover:text-indigo-600">Projects</a>
          <a href="#education" className="hover:text-indigo-600">Education</a>
          <a href="#skills" className="hover:text-indigo-600">Skills</a>
          <a href="#certifications" className="hover:text-indigo-600">Certifications</a>
          <a href="#contact" className="px-3 py-1 border rounded-md hover:bg-indigo-50">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Aspiring Software Engineer | AI, ML & Computer Vision
          </h1>
          <p className="mt-4 text-slate-600">
            Passionate about designing scalable, efficient, and user-focused
            solutions that leverage data and modern technologies.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#projects" className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow">
              View Projects
            </a>
            <a href="#contact" className="px-4 py-2 border rounded-md">
              Get in touch
            </a>
          </div>
        </div>
        <div className="order-first md:order-last">
          <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-indigo-50 to-white border flex items-center justify-center">
            <div className="text-center">
              <div className="text-slate-400 text-sm">Featured Project</div>
              <div className="mt-2 font-semibold">Driver Drowsiness Detection</div>
              <div className="mt-3 text-xs text-slate-500">
                Real-time CNN + RNN based detection with early warning alerts.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, summary, tech, highlights }) {
  return (
    <article className="border rounded-xl p-5 bg-white shadow-sm">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{summary}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tech.map((t, i) => (
          <span key={i} className="text-xs px-2 py-1 border rounded-full">{t}</span>
        ))}
      </div>
      <ul className="mt-3 text-sm text-slate-600 space-y-1">
        {highlights.map((h, idx) => (
          <li key={idx}>• {h}</li>
        ))}
      </ul>
    </article>
  );
}

function Projects() {
  const items = [
    {
      title: "Speech Emotion Recognition System",
      summary: "AI-powered system to classify human emotions from voice inputs.",
      tech: ["TensorFlow", "Python"],
      highlights: ["Enhances human-computer interaction", "Useful for assistants & mental health analysis"],
    },
    {
      title: "Driver Drowsiness Detection with Eye Tracking",
      summary: "Real-time monitoring of eye movement to detect drowsiness.",
      tech: ["PyTorch", "OpenCV", "Dlib"],
      highlights: ["Early warning alerts to prevent accidents", "CNN + RNN architecture"],
    }
  ];

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-bold">Projects</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {items.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Education</h2>
      <div className="p-5 rounded-xl border bg-white shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-200">
        <p className="text-lg font-medium">
          B.Tech in Artificial Intelligence and Data Science
        </p>
        <p className="text-slate-600">KL University (2021 – 2025)</p>
        <p className="mt-2 text-slate-600 font-medium">GPA: 9.4 / 10.0</p>
      </div>
    </section>
  );
}

function Skills() {
  const categories = [
    {
      title: "Languages",
      items: ["Python", "Java", "C++", "C", "JavaScript", "SQL"],
    },
    {
      title: "Frameworks",
      items: ["TensorFlow", "PyTorch", "OpenCV", "Dlib"],
    },
    {
      title: "Technologies",
      items: ["Machine Learning", "Deep Learning", "Web Development"],
    },
  ];

  return (
    <section id="skills" className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Skills</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl border bg-white shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
          >
            <h3 className="font-semibold text-lg mb-3">{cat.title}</h3>
            <ul className="space-y-1 text-slate-600 text-sm">
              {cat.items.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}function LeetCodeStats() {
  return (
    <section id="leetcode" className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">LeetCode</h2>
      <a
        href="https://leetcode.com/u/klu_2100080144/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 p-5 rounded-xl border bg-white shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
          alt="LeetCode Logo"
          className="w-12 h-12 object-contain"
        />
        <div>
          <div className="text-slate-700 font-medium">Solved 148 Problems</div>
          <div className="text-slate-500 text-sm">Python: 134 • C++: 14</div>
        </div>
      </a>
    </section>
  );
}



function Certifications() {
  const items = [
    {
      title: "Oracle Certified Foundations Associate",
      link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=3A08BA2C10C056F6D7F62FB12CBF050BF9C45C015B7A247718F139CC1E5C8A2B",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
    },
    {
      title: "TensorFlow Developer Certificate",
      link: "https://www.credential.net/83613edd-5ad7-44da-ab5e-368d94f597c2#acc.wPBHDM9r",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg",
    },
  ];

  return (
    <section id="certifications" className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Certifications</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-xl border bg-white shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
          >
            <img
              src={item.logo}
              alt={`${item.title} Logo`}
              className="w-14 h-14 object-contain"
            />
            <span className="text-slate-700 font-medium">{item.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}


function Contact() {
  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Contact</h2>
      <div className="p-5 rounded-xl border bg-white shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-200 space-y-2">
        <p>Email: <a href="mailto:sricharan.sripadi@gmail.com" className="text-indigo-600">sricharan.sripadi@gmail.com</a></p>
        <p>LinkedIn: <a href="https://linkedin.com/in/charan-sripadi-063146265" className="text-indigo-600">linkedin.com/in/charan-sripadi</a></p>
        <p>GitHub: <a href="https://github.com/charansripadi" className="text-indigo-600">github.com/charansripadi</a></p>
      </div>
    </section>
  );
}


export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <Hero />
      <Projects />
      <Education />
      <Skills />
      <LeetCodeStats/>
      <Certifications />
      <Contact />
      <footer className="mt-12 border-t py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Sri Charan Sripadi — Built with React + Tailwind
      </footer>
    </div>
  );
}
