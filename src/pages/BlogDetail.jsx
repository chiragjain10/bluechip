import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogById } from '../data/blogs';
import { Helmet } from 'react-helmet';

const BlogDetail = () => {
  const { id } = useParams();
  const post = getBlogById(id);

  if (!post) {
    return (
      <div className="pt-28 container">
        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Blog Not Found</h1>
          <p className="text-gray-600 mb-6">The blog post you are looking for does not exist or may have been removed.</p>
          <Link to="/" className="inline-block bg-primary-600 text-white px-5 py-2 rounded hover:bg-primary-700 transition">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | Bluechip Blog</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://yourdomain.com/blog/${post.id}`} />

        <script type="application/ld+json">{`
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "${post.title}",
      "description": "${post.excerpt}",
      "datePublished": "${post.date}",
      "author": {
        "@type": "Person",
        "name": "Bluechip Team"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Bluechip Computer Center",
        "logo": {
          "@type": "ImageObject",
          "url": "https://yourdomain.com/logo.png"
        }
      }
    }
  `}</script>
      </Helmet>

      <div className="pt-28">
        <div className="container">
          <div className="text-sm text-gray-600 mb-4">
            <Link to="/" className="hover:text-primary-600">Home</Link>
            <span className="mx-2">/</span>
            <Link to="#" className="hover:text-primary-600">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">{post.title}</span>
          </div>

          <article className="bg-white rounded-xl shadow overflow-hidden">
            <div className="h-80 w-full overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 md:p-10">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <span>{post.date}</span>
                <span className="mx-2">•</span>
                <span>ID: {post.id}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{post.title}</h1>

              <div className="prose max-w-none prose-p:leading-7 prose-p:text-gray-800">
                {post.paragraphs.map((p, i) => (
                  <p key={i} className="mb-5">{p}</p>
                ))}
              </div>

              <div className="mt-10 border-t pt-6 flex items-center justify-between">
                <Link to="/" className="text-primary-600 hover:text-primary-800 font-medium">← Back to Home</Link>
                <Link to="/" className="text-primary-600 hover:text-primary-800 font-medium">Explore Courses</Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  );
};

export default BlogDetail;
