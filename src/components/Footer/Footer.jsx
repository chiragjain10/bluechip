import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-14">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10">
          <div>
            <h3 className="text-2xl font-bold text-white">BlueChip</h3>
            <p className="mt-4 text-gray-400">
              Blue Chip Computer & Spoken English Institute. 25+ years of excellence in IT and professional education.
            </p>
            <div className="flex space-x-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
                <FaFacebookF />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
                <FaInstagram />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
                <FaLinkedinIn />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
                <FaYoutube />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-white text-white">Home</Link></li>
              <li><Link to="/about" className="hover:text-white text-white">About</Link></li>
              <li><Link to="/courses" className="hover:text-white text-white">Courses</Link></li>
              <li><Link to="/contact" className="hover:text-white text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Courses</h4>
            <ul className="space-y-2">
              <li><Link to="/courses" className="hover:text-white text-white">AI/ML with Python</Link></li>
              <li><Link to="/courses" className="hover:text-white text-white">Data Analytics</Link></li>
              <li><Link to="/courses" className="hover:text-white text-white">Digital Marketing</Link></li>
              <li><Link to="/courses" className="hover:text-white text-white">Web Development</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>Institute Address: 262, Usha Nagar Extention, Above Indian Bank, Sudama Nagar, Indore, 452009, Madhya Pradesh</li>
              <li>Phone: +91-9826078720</li>
              <li>Email: bluechip.institute@gmail.com</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container py-4 text-sm text-gray-400 flex flex-col sm:flex-row items-center justify-between">
          <div>© {year} Blue Chip Computer & Spoken English Institute.</div>
          <div className="mt-2 sm:mt-0" style={{visibility:"hidden"}}>Designed by <a href='https://letskillify.com' target="_blank" rel="noopener noreferrer">LetSkillify</a></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
