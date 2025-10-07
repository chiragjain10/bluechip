import React from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import { Helmet } from 'react-helmet';

const Blog = () => {
  return (
    <>
      <Helmet>
        <title>Bluechip Blog | IT & Data Science Career Guides</title>
        <meta name="description" content="Read blogs on Data Analytics, Data Science, Python, AI, Digital Marketing, and career tips from Bluechip Computer Center, Indore." />
        <link rel="canonical" href="https://yourdomain.com/blogs" />

        <script type="application/ld+json">{`
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Bluechip Blog",
      "description": "Bluechip Computer Center publishes blogs on IT courses, Data Science, Python, AI, and career growth in Indore."
    }
  `}</script>
      </Helmet>

      <div className="pt-28">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold">All Blogs</h1>
              <p className="text-gray-600 mt-2">Explore all our articles on Programming, AI, Data, Careers and more.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((post, idx) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow group hover:shadow-2xl transition-all duration-300"
                data-aos="fade-up"
                data-aos-delay={idx * 60}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-medium px-2.5 py-1 rounded">
                    {post.date}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[3.25rem]">{post.title}</h3>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3 min-h-[3.5rem]">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <Link
                      to={`/blog/${post.id}`}
                      className="text-primary-600 hover:text-primary-800 font-medium inline-flex items-center"
                    >
                      Read More
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
