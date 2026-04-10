import React from "react";
import {
  Code,
  Database,
  Brain,
  Globe,
  Award,
  GraduationCap,
} from "lucide-react";
import aboutImage from "../assets/aboutImage.jpg";
const About = ({ darkMode }) => {
  const skills = [
    { name: "JavaScript/TypeScript", level: 95 },
    { name: "Python", level: 85 },
    { name: "React", level: 95 },
    { name: "Node.js", level: 95 },
    { name: "Machine Learning", level: 78 },
    { name: "Data Visualization", level: 80 },
    { name: "PostgreSQL/MongoDB/", level: 80 },
    { name: "MySql", level: 95 },
  ];

  const techStack = [
    {
      category: "Frontend",
      icon: Globe,
      techs: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Bootstrap"],
    },
    {
      category: "Backend",
      icon: Code,
      techs: ["Node.js", "Express", "REST API", "Django"],
    },
    {
      category: "Data Science",
      icon: Brain,
      techs: [
        "Python",
        "Hdfs",
        "PySpark",
        "Apache Spark",
        "Apache Kafka",
        "Pandas",
      ],
    },
    {
      category: "Databases",
      icon: Database,
      techs: ["PostgreSQL", "MongoDB", "MySql"],
    },
  ];

  return (
    <section
      id="about"
      className={`py-20 ${darkMode ? "bg-gray-800" : "bg-white"}`}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            About Me
          </h2>
          <p
            className={`text-xl max-w-3xl mx-auto ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Passionate about leveraging technology and data to solve complex
            problems and drive innovation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image and Summary */}
          <div>
            <div className="mb-8">
              <div className="w-80 h-80 mx-auto  bg-gradient-to-r p-1">
                <div
                  className={`w-full h-full rounded-2xl flex items-center justify-center text-8xl font-bold ${
                    darkMode
                      ? "bg-gray-800 text-white"
                      : "bg-white text-gray-800"
                  }`}
                >
                  {/* 👨‍💻 */}
                  <img src={aboutImage} />
                </div>
              </div>
            </div>

            <div
              className={`${
                darkMode ? "text-gray-300" : "text-gray-600"
              } text-lg leading-relaxed space-y-4`}
            >
              <p>
                With junior in full-stack development and 2
                years in data science research, I specialize in creating
                scalable web applications and extracting meaningful insights
                from complex datasets.
              </p>
              <p>
                My unique combination of software development skills and
                research background allows me to approach problems from both
                technical and analytical perspectives, delivering solutions that
                are not only functional but also data-driven and scientifically
                sound.
              </p>
            </div>
          </div>

          {/* Right Column - Skills */}
          <div>
            <h3
              className={`text-2xl font-bold mb-6 ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Technical Skills
            </h3>
            <div className="space-y-4 mb-8">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span
                      className={`font-medium ${
                        darkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      {skill.name}
                    </span>
                    <span
                      className={`text-sm ${
                        darkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  <div
                    className={`h-2 rounded-full ${
                      darkMode ? "bg-gray-700" : "bg-gray-200"
                    }`}
                  >
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div
              className={`p-6 rounded-lg ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}
            >
              <div className="flex items-center mb-4">
                <GraduationCap className="text-blue-600 mr-3" size={24} />
                <h4
                  className={`text-lg font-bold ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Education
                </h4>
              </div>
              <div
                className={`space-y-2 ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                <p>
                  <strong>BSC in Computer Science</strong> - Debre Birhan
                  University (2021)
                </p>
                {/* <p>
                  <strong>MS in Data Science</strong> - MIT (2020)
                </p> */}
                <p>
                  <strong>Full Stack Web Development</strong> - Evangadi-Tech
                  (2025)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Grid */}
        <div>
          <h3
            className={`text-2xl font-bold text-center mb-12 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Technology Stack
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((category) => (
              <div
                key={category.category}
                className={`p-6 rounded-lg transition-transform hover:scale-105 ${
                  darkMode ? "bg-gray-700" : "bg-gray-50"
                }`}
              >
                <div className="flex items-center mb-4">
                  <category.icon className="text-blue-600 mr-3" size={24} />
                  <h4
                    className={`font-bold ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {category.category}
                  </h4>
                </div>
                <div className="space-y-2">
                  {category.techs.map((tech) => (
                    <span
                      key={tech}
                      className={`inline-block px-3 py-1 rounded-full text-sm mr-2 mb-2 ${
                        darkMode
                          ? "bg-gray-600 text-gray-300"
                          : "bg-white text-gray-700 border"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
