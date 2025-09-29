import React from 'react';

const skills = {
  Languages: ['HTML', 'CSS', 'JavaScript', 'Python'],
  'Web Development': ['React.js', 'Bootstrap', 'Node.js (Basics)'],
  'Tools & Platforms': ['Git & GitHub', 'VS Code', 'MongoDB'],
};

const TechnicalSkills = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto text-gray-800">
      <h2 className="text-4xl font-bold mb-8 text-indigo-700 text-center">What I Know</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {Object.entries(skills).map(([category, items], index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-6 border-l-4 border-indigo-500">
            <h3 className="text-2xl font-semibold text-indigo-700 mb-4">{category}</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {items.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechnicalSkills;