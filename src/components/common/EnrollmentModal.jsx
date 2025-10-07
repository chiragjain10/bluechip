import React, { useState, useEffect } from 'react';
import { useEnrollmentModal } from './EnrollmentModalContext';
import emailjs from '@emailjs/browser';

// Configure via environment variables (for production security)
const SERVICE_ID = 'service_glkgp6k';
const TEMPLATE_ID = 'template_fzfwwe4';
const PUBLIC_KEY = 'DTpk-3qC7NBmJRXAV';

const interests = [
  'Python Programming',
  'WEB Development',
  'Data Science',
  'Data Analytics',
  'Ethical Hacking',
  'English Spoken',
  'Others',
];

const EnrollmentModal = () => {
  const { isOpen, closeModal } = useEnrollmentModal();

  const [form, setForm] = useState({
    name: '',
    phone1: '',
    userClass: '',
    interest: '',
    otherInterest: '',
  });

  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setForm((prev) => ({ ...prev, interest: '' }));
  }, []);

  if (!isOpen) return null;

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    setSuccess('');

    const payload = {
      name: form.name,
      phone1: form.phone1,
      userClass: form.userClass,
      interest: form.interest === 'Others' ? form.otherInterest : form.interest,
    };

    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        throw new Error(
          'Email service not configured. Please set SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY.'
        );
      }

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, PUBLIC_KEY);

      setSuccess('Your inquiry has been sent successfully. We will contact you soon.');
      setForm({ name: '', phone1: '', userClass: '', interest: '', otherInterest: '' });

      setTimeout(() => {
        setSuccess('');
        closeModal();
      }, 1500);
    } catch (err) {
      setError(err?.message || 'Failed to send. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const InterestExtra =
    form.interest === 'Others' ? (
      <input
        type="text"
        name="otherInterest"
        value={form.otherInterest}
        onChange={onChange}
        placeholder="Please specify"
        className="mt-2 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:outline-none"
        required
      />
    ) : null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={closeModal}
        aria-hidden="true"
      />

      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden animate-fadeIn">
          <div className="flex items-center justify-between p-5 border-b">
            <h3 className="text-xl font-semibold">Quick Inquiry</h3>
            <button
              onClick={closeModal}
              className="text-gray-500 hover:text-gray-700"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <form onSubmit={onSubmit} className="p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={onChange}
                required
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                name="phone1"
                value={form.phone1}
                onChange={onChange}
                pattern="[0-9]{10}"
                placeholder="10-digit number"
                required
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <input
                type="text"
                name="userClass"
                value={form.userClass}
                onChange={onChange}
                placeholder="e.g., 10th, 12th, B.Sc, Working Professional"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Interested in</label>
              <select
                name="interest"
                value={form.interest}
                onChange={onChange}
                required
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:outline-none"
              >
                <option value="" disabled>
                  Select an option
                </option>
                {interests.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {InterestExtra}
            </div>

            {error && <div className="text-sm text-red-600">{error}</div>}
            {success && <div className="text-sm text-green-600">{success}</div>}

            <div className="pt-2 flex items-center justify-end gap-3">
              <button type="button" onClick={closeModal} className="btn btn-outline">
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary min-w-[120px]"
                disabled={sending}
              >
                {sending ? 'Sending…' : 'Send'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentModal;
