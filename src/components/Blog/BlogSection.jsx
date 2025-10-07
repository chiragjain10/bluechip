import React from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../../data/blogs';

const BlogSection = () => {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-primary-600 font-semibold">Blog</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Latest from Our Blog</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.slice(0, 3).map((post, idx) => (
            <article
              key={post.id}
              className="bg-white rounded-xl overflow-hidden shadow group hover:shadow-2xl transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={idx * 80}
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
                    aria-label={`Read more about ${post.title}`}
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
        <div className="flex justify-center mt-8">
          <Link
            to="/blog"
            className="bg-primary-600 text-white hover:text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors w-fit"
          >
            View All Blogs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
