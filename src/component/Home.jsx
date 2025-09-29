import React from 'react';
import profileImage from 'src/assets/image.png'; // Replace with your actual image path

const Home = () => {
  return (
    <section className="min-h-screen bg-blue-100 text-gray-900 flex items-center justify-center px-6">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between py-20">
        
        {/* Left Side Full Photo */}
        <div className="md:w-1/2 flex justify-center mb-12 md:mb-0">
          <img
            src={profileImage}
            alt="Sapana Tandel"
            className="w-[400px] h-auto object-cover rounded-xl border-4 border-blue-100"
          />
        </div>

        {/* Right Side Text */}
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl font-bold text-blue-900">Hello, I’m Sapana Tandel</h1>
          <h2 className="text-xl text-blue-700 font-semibold">ServiceNow Admin & Web Developer</h2>
          <p className="text-gray-800">
            As a ServiceNow Admin and Web Developer, I specialize in building responsive applications and streamlining digital workflows. I enjoy crafting clean, user-friendly interfaces while automating processes that improve efficiency and collaboration. Whether I’m designing a front-end experience or configuring ServiceNow modules, I focus on creating solutions that are both functional and elegant.
          </p>
          <a
            href="src/assets/sapna-tandel-Resume.pdf" // Replace with your actual resume path
            download
            className="inline-block bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition font-medium"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;