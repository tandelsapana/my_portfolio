import React from 'react';

const educationData = [
  {
    degree: 'Bachelor of Engineering in Information Technology',
    institution: 'Sinhgad College of Engineering, Pune',
    year: '2022 – 2026',
    percentage: 'Pursuing',
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic, Pune',
    year: '2019 – 2022',
    percentage: '64.67%',
  },
  {
    degree: 'SSC (10th Standard)',
    institution: 'Seva Ashram Vidyalaya, Boisar',
    year: '2018 – 2019',
    percentage: '77.60%',
  },
];

const Academics = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto text-gray-800">
      <h2 className="text-4xl font-bold mb-8 text-indigo-700 text-center">Academic Background</h2>
      <div className="space-y-6">
        {educationData.map((item, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-6 border-l-4 border-indigo-500">
            <h3 className="text-2xl font-semibold text-indigo-700 mb-2">{item.degree}</h3>
            <p className="text-gray-700"><strong>Institution:</strong> {item.institution}</p>
            <p className="text-gray-700"><strong>Year:</strong> {item.year}</p>
            <p className="text-gray-700"><strong>Percentage:</strong> {item.percentage}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Academics;