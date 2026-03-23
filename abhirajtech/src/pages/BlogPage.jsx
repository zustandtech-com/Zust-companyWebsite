import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaSearch, FaCalendar, FaUser, FaTag, FaArrowRight, FaClock, FaComment } from 'react-icons/fa';
import './BlogPage.css';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    'all',
    'Web Development',
    'Mobile Apps',
    'AI/ML',
    'Cloud Computing',
    'Tech News'
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Web Development: What to Expect in 2024',
      excerpt: 'Explore the latest trends and technologies shaping the future of web development, from AI-powered development to WebAssembly.',
      content: 'Full content here...',
      author: 'Abhishek Yadav',
      authorImage: '/abhi.png',
      date: 'March 5, 2024',
      readTime: '5 min read',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80',
      comments: 12,
      tags: ['React', 'Vue', 'Angular', 'WebAssembly']
    },
    {
      id: 2,
      title: 'Building Scalable Mobile Apps with React Native',
      excerpt: 'Learn best practices for building performant and scalable mobile applications using React Native and modern tools.',
      content: 'Full content here...',
      author: 'Priya Sharma',
      authorImage: '/images/priya.jpg',
      date: 'March 3, 2024',
      readTime: '7 min read',
      category: 'Mobile Apps',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      comments: 8,
      tags: ['React Native', 'iOS', 'Android', 'Mobile']
    },
    {
      id: 3,
      title: 'AI in Healthcare: Revolutionizing Patient Care',
      excerpt: 'Discover how artificial intelligence is transforming healthcare, from diagnosis to treatment planning and drug discovery.',
      content: 'Full content here...',
      author: 'Rahul Verma',
      authorImage: '/images/rahul.jpg',
      date: 'March 1, 2024',
      readTime: '6 min read',
      category: 'AI/ML',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      comments: 15,
      tags: ['AI', 'Healthcare', 'Machine Learning', 'Innovation']
    },
    {
      id: 4,
      title: 'Cloud Migration Strategies for Enterprise',
      excerpt: 'A comprehensive guide to planning and executing successful cloud migration for large enterprises.',
      content: 'Full content here...',
      author: 'Anjali Patel',
      authorImage: '/images/anjali.jpg',
      date: 'Feb 28, 2024',
      readTime: '8 min read',
      category: 'Cloud Computing',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80',
      comments: 6,
      tags: ['AWS', 'Azure', 'Cloud', 'DevOps']
    },
    {
      id: 5,
      title: 'Machine Learning for Beginners: A Practical Guide',
      excerpt: 'Start your machine learning journey with this hands-on guide covering essential concepts and practical examples.',
      content: 'Full content here...',
      author: 'Abhishek Yadav',
      authorImage: '/abhi.png',
      date: 'Feb 25, 2024',
      readTime: '10 min read',
      category: 'AI/ML',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      comments: 21,
      tags: ['Python', 'TensorFlow', 'ML', 'Data Science']
    },
    {
      id: 6,
      title: 'The Rise of Progressive Web Apps (PWAs)',
      excerpt: 'Why PWAs are becoming the future of web development and how they bridge the gap between web and mobile apps.',
      content: 'Full content here...',
      author: 'Priya Sharma',
      authorImage: '/images/priya.jpg',
      date: 'Feb 22, 2024',
      readTime: '4 min read',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1517292987719-0369a794ec0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80',
      comments: 9,
      tags: ['PWA', 'JavaScript', 'Web', 'Mobile']
    }
  ];

  const featuredPosts = blogPosts.slice(0, 2);

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="blog-page"
    >
      {/* Featured Posts */}
      <section className="featured-posts">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="page-heading"
          >
            <h1>Our <span className="gradient-text">Blog</span></h1>
            <p>Insights, thoughts, and stories from our team</p>
          </motion.div>
          
          <h2 className="section-title">Featured <span className="gradient-text">Posts</span></h2>
          <div className="featured-grid">
            {featuredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="featured-card"
              >
                <div className="featured-image">
                  <img src={post.image} alt={post.title} />
                  <span className="featured-category">{post.category}</span>
                </div>
                <div className="featured-content">
                  <div className="post-meta">
                    <span><FaUser /> {post.author}</span>
                    <span><FaCalendar /> {post.date}</span>
                    <span><FaClock /> {post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link to={`/blog/${post.id}`} className="read-more">
                    Read More <FaArrowRight />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid with Filters */}
      <section className="blog-grid-section">
        <div className="container">
          {/* Search and Filter */}
          <div className="blog-filters">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="category-filters">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="blog-grid">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="blog-card"
              >
                <div className="blog-card-image">
                  <img src={post.image} alt={post.title} />
                  <span className="blog-category">{post.category}</span>
                </div>
                <div className="blog-card-content">
                  <div className="blog-meta">
                    <span><FaUser /> {post.author}</span>
                    <span><FaCalendar /> {post.date}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-footer">
                    <div className="blog-tags">
                      {post.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                      ))}
                    </div>
                    <div className="blog-stats">
                      <span><FaComment /> {post.comments}</span>
                      <span><FaClock /> {post.readTime}</span>
                    </div>
                  </div>
                  <Link to={`/blog/${post.id}`} className="blog-read-more">
                    Read Full Article <FaArrowRight />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="no-posts">
              <h3>No articles found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}

          {/* Load More Button */}
          <div className="load-more">
            <button className="btn btn-outline">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="newsletter-content"
          >
            <h2>Subscribe to Our Newsletter</h2>
            <p>Get the latest tech insights and updates delivered to your inbox</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default BlogPage;