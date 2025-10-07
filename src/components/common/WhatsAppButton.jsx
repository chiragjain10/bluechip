import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  const phone = '919826078720'; // International format without +
  const message = encodeURIComponent('Hello Blue Chip Institute! I have a quick question.');
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-50 right-4 bottom-4 md:right-6 md:bottom-6 w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-500 shadow-lg flex items-center justify-center text-white hover:bg-green-600 focus:outline-none"
      aria-label="Chat on WhatsApp"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
    >
      <FaWhatsapp className="w-7 h-7 md:w-8 md:h-8" />
    </motion.a>
  );
};

export default WhatsAppButton;
