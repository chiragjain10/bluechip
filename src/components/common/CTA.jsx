import React from 'react';
import { useEnrollmentModal } from './EnrollmentModalContext';

const CTA = ({ title, description, buttonText, interest }) => {
  const { openModal } = useEnrollmentModal();
  return (
    <section className="py-16">
      <div className="container">
        <div className="rounded-2xl bg-gradient-to-r from-primary-600 to-primary-800 p-10 text-white flex flex-col md:flex-row items-center">
          <div className="md:w-2/3">
            <h3 className="text-2xl md:text-3xl font-bold" style={{color:'#fff'}}>{title}</h3>
            <p className="text-primary-100 mt-2">{description}</p>
          </div>
          <div className="md:w-1/3 mt-6 md:mt-0 md:text-right">
            <button
              onClick={() => openModal(interest || 'General Inquiry')}
              className="inline-flex items-center bg-white text-primary-700 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition"
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
