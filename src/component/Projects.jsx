import React from 'react';

const projects = [
  {
    title: 'Recruitment Management System (ServiceNow)',
    description:
      'A ServiceNow application to manage job openings, candidate applications, and interview scheduling using custom tables.',
    technologies: 'ServiceNow, JavaScript, GlideRecord',
  },
  {
    title: 'Life Journey Website',
    description:
      'A personal website describing life journey using multiple HTML pages with custom CSS layout.',
    technologies: 'HTML, CSS, JavaScript',
  },
  {
    title: 'Art Studio E-commerce Website',
    description:
      'A system frontend e-commerce site for an art studio. Includes gallery, contact form, and shopping layout.',
    technologies: 'HTML, CSS, Bootstrap',
  },
  {
    title: 'Library Management System',
    description:
      'A diploma final-year project for managing books, students, and records in a college library.',
    technologies: 'Python, SQLite',
  },
];

const Projects = () => {
  return (
    <section className="p-8 max-w-5xl mx-auto text-gray-800">
      <h2 className="text-4xl font-bold mb-8 text-indigo-700 text-center">My Projects</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-6 border-l-4 border-indigo-500 hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-indigo-700 mb-2">{project.title}</h3>
            <p className="text-gray-700 mb-2">{project.description}</p>
            <p className="text-sm text-gray-500">
              <strong>Technologies:</strong> {project.technologies}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;