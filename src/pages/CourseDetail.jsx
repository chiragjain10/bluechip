import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourseById } from '../data/courses';
import { useEnrollmentModal } from '../components/common/EnrollmentModalContext';
import { Helmet } from 'react-helmet';

const CourseDetail = () => {
  const { id } = useParams();
  const course = getCourseById(id);
  const { openModal } = useEnrollmentModal();

  if (!course) {
    return (
      <div className="pt-28 container">
        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Course Not Found</h1>
          <p className="text-gray-600 mb-6">The course you are looking for does not exist or may have been removed.</p>
          <Link to="/courses" className="inline-block bg-primary-600 text-white px-5 py-2 rounded hover:bg-primary-700 transition">Back to Courses</Link>
        </div>
      </div>
    );
  }

  // Price removed per requirement

  return (
    <>
      <Helmet>
        <title>{course.title} in Indore | Bluechip Computer Center</title>
        <meta name="description" content={`${course.title} in Indore. Learn ${course.title}. Practical training with projects. Enroll at Bluechip today.`} />
        <link rel="canonical" href={`https://yourdomain.com/courses/${course.id}`} />

        <script type="application/ld+json">{`
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "${course.title}",
      "description": "${course.overview}",
      "provider": {
        "@type": "Organization",
        "name": "Bluechip Computer Center",
        "sameAs": "https://yourdomain.com"
      }
    }
  `}</script>
      </Helmet>

      <div className="pt-28 container">
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/courses" className="hover:text-primary-600">Courses</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800">{course.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl overflow-hidden shadow">
              <img src={course.image} alt={course.title} className="w-full h-72 object-cover" />
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
                  <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-1 rounded">{course.duration}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <span className="inline-flex items-center bg-gray-100 px-3 py-1 rounded-full">Level: {course.level}</span>
                  <span className="inline-flex items-center bg-gray-100 px-3 py-1 rounded-full">Category: {course.category}</span>
                  <span className="inline-flex items-center bg-gray-100 px-3 py-1 rounded-full">Rating: ⭐ {course.rating}</span>
                  <span className="inline-flex items-center bg-gray-100 px-3 py-1 rounded-full">Students: {course.students}+</span>
                </div>

                <h2 className="text-xl font-semibold mb-2">Overview</h2>
                <p className="text-gray-700 leading-7 mb-6">{course.overview}</p>

                <h3 className="text-lg font-semibold mb-2">Key Highlights</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  {course.highlights.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow p-6 sticky top-28">
              <button
                onClick={() => openModal(course?.title || 'General Inquiry')}
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
              >
                Enroll Now
              </button>
              <p className="text-xs text-gray-500 mt-3">No prerequisites for beginner courses. Lifetime access to materials.</p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="font-semibold">Duration</div>
                  <div className="text-gray-600">{course.duration}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="font-semibold">Level</div>
                  <div className="text-gray-600">{course.level}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="font-semibold">Category</div>
                  <div className="text-gray-600">{course.category}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="font-semibold">Rating</div>
                  <div className="text-gray-600">⭐ {course.rating}</div>
                </div>
              </div>

              <Link to="/contact" className="block text-center mt-6 text-primary-600 hover:text-primary-800 font-medium">Have questions? Contact us</Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default CourseDetail;
