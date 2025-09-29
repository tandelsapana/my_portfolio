import React from 'react';

const About = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto text-gray-800">
      <h2 className="text-4xl font-bold mb-6 text-indigo-700 text-center">About Me</h2>
      <div className="space-y-6 text-lg leading-relaxed">
        <p>
          Hello! I'm <strong>Sapana Tandel</strong>, currently pursuing a Bachelor of Engineering in Information Technology at Sinhgad College of Engineering, Pune. Before this, I completed my Diploma in Computer Engineering from Government Polytechnic, Pune.
        </p>
        <p>
          I’m passionate about <span className="text-indigo-600 font-medium">web development, coding, and building applications</span> that solve real-world problems. I love learning new technologies, participating in coding challenges, and collaborating on team projects that push my creativity and skills.
        </p>
        <p>
          My goal is to become a skilled <strong>full-stack developer</strong> and <strong>ServiceNow developer</strong>, building innovative software solutions that improve lives and simplify workflows. I’m passionate about learning new technologies, solving real-world problems, and growing both technically and creatively.
        </p>
        <p>
          Outside of tech, I find joy in art, reading, and spending time in nature. These interests fuel my imagination, keep me grounded, and inspire me to approach challenges with curiosity and calm.
        </p>
      </div>
    </section>
  );
};

export default About;