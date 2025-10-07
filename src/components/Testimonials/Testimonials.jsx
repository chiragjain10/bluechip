import React from 'react';

const testimonials = [
  {
    name: 'Aarav Sharma',
    text: 'BlueChip helped me switch careers. The practical training and placement support were excellent!',
  },
  { name: 'Neha Gupta', text: 'Amazing mentors and a very supportive environment. Highly recommended!' },
  { name: 'Rohit Verma', text: 'Projects and hands-on classes made concepts crystal clear.' },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-primary-50">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-primary-600 font-semibold">Success Stories</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">What Our Students Say</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="text-gray-700">“{t.text}”</div>
              <div className="mt-4 font-semibold text-gray-900">— {t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
