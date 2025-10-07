import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', message: '' });
  const [sending, setSending] = useState(false);
  const SERVICE_ID = import.meta?.env?.VITE_EMAILJS_SERVICE_ID || '';
  const TEMPLATE_ID = import.meta?.env?.VITE_EMAILJS_TEMPLATE_ID || '';
  const PUBLIC_KEY = import.meta?.env?.VITE_EMAILJS_PUBLIC_KEY || '';

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        throw new Error('Email service not configured. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY.');
      }
      const payload = {
        name: form.name,
        email: form.email,
        mobile: form.mobile,
        message: form.message,
        to_email: 'chiragjain.personal@gmail.com',
      };
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, { publicKey: PUBLIC_KEY });
      alert('Thanks! Your message has been sent. We will contact you soon.');
      setForm({ name: '', email: '', mobile: '', message: '' });
    } catch (err) {
      alert(err?.message || 'Failed to send. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Bluechip Computer Center Indore | Get in Touch</title>
        <meta name="description" content="Contact Bluechip Computer Center, Indore for Python, Data Science, Data Analytics, AI, and IT courses. Call +91-9826078720 or email bluechip.institute@gmail.com. Address: 262, Usha Nagar Extention, Above Indian Bank, Sudama Nagar, Indore, 452009, Madhya Pradesh." />
        <link rel="canonical" href="https://yourdomain.com/contact" />

        <script type="application/ld+json">{`
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Bluechip Computer Center",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9826078720",
        "contactType": "customer service",
        "areaServed": "IN"
      }
    }
  `}</script>
      </Helmet>
      <div className="pt-28 container" data-aos="fade-up" data-aos-duration="800">
        <h1 className="text-4xl font-bold mb-6" data-aos="fade-up" data-aos-delay="50">Contact Us</h1>
        <div className="grid md:grid-cols-2 gap-8" data-aos="fade-up" data-aos-delay="100">
          <div>
            <h3 className="text-xl font-semibold mb-4">Institute Address</h3>
            <p className="text-gray-600">262, Usha Nagar Extention, Above Indian Bank, Sudama Nagar, Indore, 452009, Madhya Pradesh</p>
            <p className="text-gray-600 mt-2">Phone: +91-9826078720</p>
            <p className="text-gray-600">Email: bluechip.institute@gmail.com</p>

            <div className="mt-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d58896.24804559549!2d75.8296784!3d22.6904668!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fdb4bad4ba29%3A0x5e563e1a5f878a05!2sBlue%20Chip%20Computer%20and%20Spoken%20English%20Institute!5e0!3m2!1sen!2sin!4v1759145842269!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Blue Chip Computer and Spoken English Institute Map"
              />
            </div>
          </div>
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 focus:border-primary-500 focus:ring-primary-500" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 focus:border-primary-500 focus:ring-primary-500" required />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
                <input name="mobile" value={form.mobile} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 focus:border-primary-500 focus:ring-primary-500" required />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows="4" className="mt-1 block w-full rounded-md border-gray-300 focus:border-primary-500 focus:ring-primary-500" required />
              </div>
            </div>
            <button type="submit" className="mt-6 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700" disabled={sending}>
              {sending ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
