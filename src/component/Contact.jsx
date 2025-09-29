import React from 'react';

import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="bg-white p-8 max-w-xl mx-auto text-gray-800 border rounded-lg shadow-md">
      <h2 className="text-4xl font-bold mb-8 text-center text-black">Get in Touch</h2>
      <div className="space-y-6 text-blue-600 text-lg">
        <div className="flex items-center space-x-4">
          <FaEnvelope className="text-xl" />
          <span>sapana@example.com</span>
        </div>
        <div className="flex items-center space-x-4">
          <FaPhoneAlt className="text-xl" />
          <span>+91 1234567890</span>
        </div>
        <div className="flex items-center space-x-4">
          <FaLinkedin className="text-xl" />
          <a
            href="https://linkedin.com/in/sapanatandel"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            linkedin.com/in/sapanatandel
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <FaGithub className="text-xl" />
          <a
            href="https://github.com/sapanatandel"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            github.com/sapanatandel
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;