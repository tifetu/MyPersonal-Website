import React from "react";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";

const Experience = ({ darkMode }) => {
  const experiences = [
    {
      id: 1,
      company: "TechCorp Solutions",
      position: "Senior Full Stack Developer & Data Scientist",
      location: "San Francisco, CA",
      period: "2022 - Present",
      type: "Full-time",
      logo: "🏢",
      description:
        "Leading development of scalable web applications and implementing machine learning solutions for business intelligence.",
      achievements: [
        "Architected and deployed microservices handling 1M+ daily requests",
        "Developed ML models improving customer retention by 25%",
        "Led team of 6 developers in agile development practices",
        "Reduced infrastructure costs by 40% through optimization",
      ],
      technologies: [
        "React",
        "Node.js",
        "Python",
        "AWS",
        "PostgreSQL",
        "Docker",
        "Kubernetes",
      ],
    },
    {
      id: 2,
      company: "DataInsights Inc.",
      position: "Data Science Researcher",
      location: "Boston, MA",
      period: "2020 - 2022",
      type: "Full-time",
      logo: "📊",
      description:
        "Conducted advanced research in machine learning and developed predictive models for healthcare applications.",
      achievements: [
        "Published 3 peer-reviewed papers in top-tier journals",
        "Developed predictive models with 94% accuracy for patient outcomes",
        "Collaborated with clinical teams to implement AI solutions",
        "Secured $200K in research funding through grant applications",
      ],
      technologies: [
        "Python",
        "TensorFlow",
        "PyTorch",
        "R",
        "Apache Spark",
        "Hadoop",
      ],
    },
    {
      id: 3,
      company: "StartupXYZ",
      position: "Full Stack Developer",
      location: "Austin, TX",
      period: "2019 - 2020",
      type: "Full-time",
      logo: "🚀",
      description:
        "Built the entire web platform from scratch for a fintech startup, handling both frontend and backend development.",
      achievements: [
        "Developed MVP that secured $2M Series A funding",
        "Implemented real-time trading features with sub-second latency",
        "Built automated testing suite achieving 95% code coverage",
        "Established CI/CD pipelines reducing deployment time by 80%",
      ],
      technologies: [
        "Vue.js",
        "Express.js",
        "MongoDB",
        "Redis",
        "WebSocket",
        "Jest",
      ],
    },
    {
      id: 4,
      company: "University Research Lab",
      position: "Graduate Research Assistant",
      location: "Cambridge, MA",
      period: "2018 - 2019",
      type: "Part-time",
      logo: "🎓",
      description:
        "Conducted research on distributed systems and contributed to open-source projects while pursuing graduate studies.",
      achievements: [
        "Contributed to Apache Kafka with 3 accepted pull requests",
        "Developed distributed computing framework for climate modeling",
        "Mentored 5 undergraduate students in research projects",
        "Presented findings at 4 international conferences",
      ],
      technologies: ["Java", "Apache Kafka", "Apache Storm", "Scala", "Docker"],
    },
  ];

  return (
    <section
      id="experience"
      className={`py-20 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Professional Experience
          </h2>
          <p
            className={`text-xl max-w-3xl mx-auto ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            A journey through diverse roles in technology, research, and
            innovation
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 ${
              darkMode ? "bg-gray-700" : "bg-gray-300"
            }`}
          ></div>

          {experiences.map((experience, index) => (
            <div
              key={experience.id}
              className={`relative mb-12 ${
                index % 2 === 0 ? "md:ml-0" : "md:ml-auto"
              } md:w-1/2`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-6 md:left-auto ${
                  index % 2 === 0 ? "md:-right-4" : "md:-left-4"
                } w-8 h-8 rounded-full border-4 flex items-center justify-center ${
                  darkMode
                    ? "bg-gray-900 border-blue-600"
                    : "bg-white border-blue-600"
                }`}
              >
                <Briefcase size={16} className="text-blue-600" />
              </div>

              {/* Experience Card */}
              <div
                className={`ml-20 md:ml-0 p-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl ${
                  darkMode ? "bg-gray-800" : "bg-white"
                } ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-3xl mr-3">{experience.logo}</span>
                    <div>
                      <h3
                        className={`text-xl font-bold ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {experience.position}
                      </h3>
                      <p className="text-blue-600 font-semibold">
                        {experience.company}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      experience.type === "Full-time"
                        ? "bg-green-100 text-green-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {experience.type}
                  </span>
                </div>

                <div
                  className={`flex flex-wrap items-center gap-4 mb-4 text-sm ${
                    darkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    {experience.period}
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-1" />
                    {experience.location}
                  </div>
                </div>

                <p
                  className={`mb-4 ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {experience.description}
                </p>

                {/* Key Achievements */}
                <div className="mb-4">
                  <h4
                    className={`font-semibold mb-2 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Key Achievements:
                  </h4>
                  <ul
                    className={`space-y-1 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {experience.achievements.map(
                      (achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start">
                          <span className="text-blue-600 mr-2 mt-1">•</span>
                          {achievement}
                        </li>
                      )
                    )}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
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
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div
            className={`inline-block p-8 rounded-lg ${
              darkMode ? "bg-gray-800" : "bg-white"
            } shadow-lg`}
          >
            <h3
              className={`text-2xl font-bold mb-4 ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Let's Work Together
            </h3>
            <p
              className={`mb-6 ${darkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              I'm always open to discussing new opportunities and exciting
              projects.
            </p>
            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold 
                       transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
            >
              <ExternalLink size={20} />
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
