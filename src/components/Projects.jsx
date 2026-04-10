import React, { useState } from "react";
import { ExternalLink, Github, Filter } from "lucide-react";
import amazonimage from "../assets/amazon-clone.jpg";
import netfleximage from "../assets/netflix.jpg";
import envagadiImage from "../assets/evangad-forum.jpg";
import appleImage from "../assets/apple.webp";
const Projects = ({ darkMode }) => {
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "Amazon Website ",
      description:
        "Shop millions of products, read reviews, get fast delivery, and enjoy a seamless online shopping experience.",
      image: amazonimage,
      technologies: ["React", "Node.js", "stripe", "firebase"],
      category: "Full Stack",
      liveUrl: "https://amazonwebsit.netlify.app/",
      githubUrl: "https://github.com/tifetu/amazon-frontend",
    },
    {
      id: 2,
      title: "NetFlix Website",
      description:
        "Unlimited movies, TV shows, and originals. Watch anywhere. Cancel anytime. Entertainment at your fingertips.",
      image: netfleximage,
      technologies: ["React.js", "Api", "javaScript"],
      category: "Full Stack",
      liveUrl: "https://tifetu.github.io/NetFlix-project/",
      githubUrl: "https://github.com/tifetu/NetFlix-project",
    },
    {
      id: 3,
      title: "Evangadi Forum(Q&A) Website",
      description:
        "Ask questions, share knowledge, connect with experts, and grow together in an engaging online community.",
      image: envagadiImage,
      technologies: [
        "React js",
        "bootstrap",
        "javaScript",
        "REST Api",
        "Node.js",
        "Express.js",
        "MySql",
      ],
      category: "Full Stack",
      liveUrl: "https://evangad.tifetunigussie.com",
      githubUrl: "https://github.com/tifetu/Evangadi-ForumG1",
    },
    {
      id: 4,
      title: "Apple replica website",
      description:
        "Modern Apple clone website with clean layout, smooth transitions, and realistic showcase of iconic products.",
      image: appleImage,
      technologies: ["React js", "Bootstrap", "css"],
      category: "Full Stack",
      liveUrl: "https://reliable-praline-54e47b.netlify.app",
      githubUrl: "https://github.com/tifetu/apple-project-react",
    },
    {
      id: 5,
      title: "Abe Garage system",
      description: "modern garage system build with nodejs and reactjs.",
      image:
        "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React js", "Node.js", "tailwind", "express", "mysql2"],
      category: "Full Stack",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    // {
    //   id: 6,
    //   title: "Financial Time Series Analysis",
    //   description:
    //     "Advanced time series analysis tool for cryptocurrency price prediction using LSTM neural networks and technical indicators.",
    //   image:
    //     "https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=800",
    //   technologies: [
    //     "Python",
    //     "PyTorch",
    //     "Streamlit",
    //     "Alpha Vantage API",
    //     "Plotly",
    //   ],
    //   category: "Data Science",
    //   liveUrl: "https://example.com",
    //   githubUrl: "https://github.com",
    // },
  ];

  const categories = ["All", "Full Stack", "Data Science"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className={`py-20 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Featured Projects
          </h2>
          <p
            className={`text-xl max-w-3xl mx-auto mb-8 ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            A showcase of my work spanning full-stack development and data
            science applications
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeFilter === category
                    ? "bg-blue-600 text-white"
                    : darkMode
                    ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Filter size={16} />
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 group ${
                darkMode ? "bg-gray-800" : "bg-white"
              } shadow-lg hover:shadow-2xl`}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3
                  className={`text-xl font-bold mb-3 ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {project.title}
                </h3>
                <p
                  className={`mb-4 ${
                    darkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        darkMode
                          ? "bg-gray-700 text-gray-300"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 font-medium transition-colors ${
                      darkMode
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
