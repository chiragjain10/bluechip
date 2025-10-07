import React, { useState } from 'react';
import { FaRobot, FaTimes, FaWhatsapp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const RobotAssistant = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed left-4 bottom-4 md:left-6 md:bottom-6 z-50">
      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        className={`w-14 h-14 md:w-16 md:h-16 rounded-full shadow-lg flex items-center justify-center transition focus:outline-none ${
          open ? 'bg-primary-600 text-white' : 'bg-white text-primary-600'
        }`}
        aria-label="Open assistant"
        animate={open ? { rotate: [0, 10, -10, 0] } : { y: [0, -3, 0] }}
        transition={{ duration: open ? 0.5 : 2, repeat: open ? 0 : Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
      >
        {open ? <FaTimes className="w-6 h-6" /> : <FaRobot className="w-7 h-7 md:w-8 md:h-8" />}
      </motion.button>

      {/* Popup Card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            className="mt-3 w-72 md:w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden"
            role="dialog"
            aria-modal="true"
          >
            <div className="p-4">
            <div className="flex items-start">
              <div className="mr-3 p-2 rounded-lg bg-primary-50 text-primary-700">
                <FaRobot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Hi! Need any help?</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Ask about courses, fees, or career guidance. I'm here to assist you.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <a
                href="/courses"
                className="px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 text-center"
              >
                View Courses
              </a>
              <a
                href="/contact"
                className="px-3 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 text-center"
              >
                Contact Us
              </a>
            </div>

            <a
              href="https://wa.me/919826078720?text=Hello%20Blue%20Chip%20Institute!%20I%20have%20a%20question."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RobotAssistant;
