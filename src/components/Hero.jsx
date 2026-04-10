import React from "react";
import { Download, ExternalLink, Github, Linkedin } from "lucide-react";
import herosImage from "../assets/img2.jpg";
const Hero = ({ darkMode }) => {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const downloadResume = () => {
    // In a real implementation, this would download the actual resume
    console.log("Downloading resume...");
  };

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center relative overflow-hidden mt-2.5 ${
        darkMode
          ? "bg-gray-900"
          : "bg-gradient-to-br from-blue-50 to-indigo-100"
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div
          className={`absolute top-20 left-20 w-72 h-72 rounded-full opacity-20 ${
            darkMode ? "bg-blue-500" : "bg-blue-300"
          } animate-pulse`}
        ></div>
        <div
          className={`absolute bottom-20 right-20 w-96 h-96 rounded-full opacity-10 ${
            darkMode ? "bg-purple-500" : "bg-purple-300"
          } animate-pulse delay-1000`}
        ></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="mb-8">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-r from-blue-600 to-purple-600 p-1">
              <div
                className={`w-full h-full rounded-full flex items-center justify-center text-6xl font-bold ${
                  darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-800"
                }`}
              >
                <img
                  src={herosImage}
                  alt="Profile"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h1
            className={`text-5xl md:text-5xl font-bold mb-6 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Full Stack Developer &{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Data Science Researcher
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-xl md:text-1xl mb-8 max-w-3xl mx-auto ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            I combine web development expertise (building interactive, scalable
            applications) with data science skills (analyzing and deriving
            insights from data) to create smart, impactful solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={scrollToProjects}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold 
                       transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <ExternalLink size={20} />
              View Projects
            </button>
            <button
              onClick={downloadResume}
              className={`border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white 
                         px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 
                         flex items-center justify-center gap-2 ${
                           darkMode ? "hover:border-blue-500" : ""
                         }`}
            >
              <Download size={20} />
              Download Resume
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
                darkMode
                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              } shadow-lg`}
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
                darkMode
                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              } shadow-lg`}
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div
          className={`w-6 h-10 border-2 rounded-full ${
            darkMode ? "border-gray-400" : "border-gray-400"
          }`}
        >
          <div
            className={`w-1 h-3 rounded-full mx-auto mt-2 ${
              darkMode ? "bg-gray-400" : "bg-gray-400"
            } animate-pulse`}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
