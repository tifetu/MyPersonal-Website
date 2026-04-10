
import React from "react";
import { BookOpen, ExternalLink, Award, Calendar } from "lucide-react";

const Research = ({ darkMode }) => {
  const publications = [
    {
      id: 1,
      title: "Deep Learning Approaches for Predictive Healthcare Analytics",
      journal: "Journal of Medical Informatics",
      year: "2024",
      authors: "John Doe, Jane Smith, Robert Johnson",
      abstract:
        "This paper presents novel deep learning methodologies for predicting patient outcomes in healthcare settings...",
      link: "https://example.com/paper1",
      citations: 23,
    },
    {
      id: 2,
      title: "Scalable Web Architecture for Real-time Data Processing",
      journal: "IEEE Transactions on Software Engineering",
      year: "2023",
      authors: "John Doe, Alice Brown",
      abstract:
        "We propose a scalable architecture pattern for handling real-time data streams in web applications...",
      link: "https://example.com/paper2",
      citations: 41,
    },
    {
      id: 3,
      title: "Machine Learning for Climate Change Impact Assessment",
      journal: "Nature Climate Change",
      year: "2023",
      authors: "John Doe, Climate Research Team",
      abstract:
        "Application of advanced ML techniques to assess and predict climate change impacts on global ecosystems...",
      link: "https://example.com/paper3",
      citations: 67,
    },
  ];

  const researchProjects = [
    {
      id: 1,
      title: "AI-Driven Healthcare Optimization",
      period: "2023 - Present",
      description:
        "Leading a multi-disciplinary team to develop AI solutions for optimizing hospital resource allocation and patient care pathways.",
      technologies: ["TensorFlow", "PyTorch", "Apache Kafka", "Docker"],
      status: "Ongoing",
    },
    {
      id: 2,
      title: "Sustainable Urban Planning with Big Data",
      period: "2022 - 2023",
      description:
        "Analyzed urban mobility patterns using big data analytics to inform sustainable city planning decisions.",
      technologies: ["Apache Spark", "Hadoop", "Python", "GIS"],
      status: "Completed",
    },
    {
      id: 3,
      title: "Quantum Computing for Optimization Problems",
      period: "2021 - 2022",
      description:
        "Explored quantum algorithms for solving complex optimization problems in logistics and supply chain management.",
      technologies: ["Qiskit", "Python", "IBM Quantum", "Optimization"],
      status: "Completed",
    },
  ];

  const achievements = [
    "Best Paper Award - International Conference on Data Science 2024",
    "NSF Graduate Research Fellowship Recipient",
    "Google Research Scholar Grant - $50,000",
    "Outstanding PhD Thesis Award - Stanford University",
  ];

  return (
    <section
      id="research"
      className={`py-20 ${darkMode ? "bg-gray-800" : "bg-white"}`}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Research & Publications
          </h2>
          <p
            className={`text-xl max-w-3xl mx-auto ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Contributing to the advancement of technology through rigorous
            research and scientific publications
          </p>
        </div>

        {/* Publications */}
        <div className="mb-16">
          <h3
            className={`text-2xl font-bold mb-8 flex items-center ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            <BookOpen className="mr-3 text-blue-600" size={28} />
            Recent Publications
          </h3>
          <div className="space-y-6">
            {publications.map((paper) => (
              <div
                key={paper.id}
                className={`p-6 rounded-lg transition-all duration-300 hover:shadow-lg ${
                  darkMode
                    ? "bg-gray-700 hover:bg-gray-650"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div className="flex-1">
                    <h4
                      className={`text-lg font-bold mb-2 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {paper.title}
                    </h4>
                    <p
                      className={`text-sm mb-2 ${
                        darkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      <strong>{paper.journal}</strong> • {paper.year} •{" "}
                      {paper.citations} citations
                    </p>
                    <p
                      className={`text-sm mb-3 ${
                        darkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {paper.authors}
                    </p>
                  </div>
                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 flex items-center gap-2 font-medium transition-colors"
                  >
                    <ExternalLink size={16} />
                    View Paper
                  </a>
                </div>
                <p
                  className={`${darkMode ? "text-gray-300" : "text-gray-700"}`}
                >
                  {paper.abstract}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Research Projects */}
        <div className="mb-16">
          <h3
            className={`text-2xl font-bold mb-8 flex items-center ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            <Calendar className="mr-3 text-blue-600" size={28} />
            Research Projects
          </h3>
          <div className="space-y-6">
            {researchProjects.map((project) => (
              <div
                key={project.id}
                className={`p-6 rounded-lg border-l-4 border-blue-600 ${
                  darkMode ? "bg-gray-700" : "bg-gray-50"
                }`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h4
                      className={`text-lg font-bold mb-2 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {project.title}
                    </h4>
                    <p
                      className={`text-sm mb-3 ${
                        darkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      {project.period}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === "Ongoing"
                        ? "bg-green-100 text-green-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <p
                  className={`mb-4 ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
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

        {/* Achievements */}
        <div>
          <h3
            className={`text-2xl font-bold mb-8 flex items-center ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            <Award className="mr-3 text-blue-600" size={28} />
            Academic Achievements
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg flex items-center ${
                  darkMode ? "bg-gray-700" : "bg-gray-50"
                }`}
              >
                <Award
                  className="text-yellow-500 mr-3 flex-shrink-0"
                  size={20}
                />
                <span
                  className={`${darkMode ? "text-gray-300" : "text-gray-700"}`}
                >
                  {achievement}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;