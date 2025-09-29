import React from 'react';

const achievements = [
  {
    title: 'ServiceNow Certification',
    description: 'Completed the "Python for Data Science" course from Coursera in 2023, gaining foundational skills in data analysis and scripting.',
  },
  {
    title: 'Web Development Internship',
    description: 'Successfully completed a hands-on internship focused on building responsive websites using HTML, CSS, and JavaScript.',
  },
  {
    title: 'Beyond ChatGPT Generative AI',
    description:'"AI in Education" in the 2025 college journal, exploring the impact of artificial intelligence on learning systems.',
  },
];

const Achievements = () => {
  return (
    <section className="p-8 max-w-5xl mx-auto text-gray-800">
      <h2 className="text-4xl font-bold mb-8 text-indigo-700 text-center">My Achievements</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {achievements.map((item, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-6 border-l-4 border-indigo-500 hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-indigo-700 mb-2">{item.title}</h3>
            <p className="text-gray-700">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;