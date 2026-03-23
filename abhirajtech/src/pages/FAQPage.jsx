import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaSearch } from 'react-icons/fa';
import './FAQPage.css';

const FAQPage = () => {
  const [openItems, setOpenItems] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      category: 'General Questions',
      icon: '❓',
      questions: [
        {
          q: 'What is ZustandTech?',
          a: 'ZustandTech is a full-service software development company specializing in web development, mobile apps, cloud solutions, and AI/ML services. We help businesses transform their ideas into innovative digital solutions.'
        },
        {
          q: 'When was ZustandTech founded?',
          a: 'ZustandTech was founded in 2020 by Abhishek Yadav with a mission to help businesses leverage technology for growth and success.'
        },
        {
          q: 'Where is ZustandTech located?',
          a: 'Our headquarters is located in Silicon Valley, California, with development centers in Bangalore, Mumbai, and Pune, India. We also have a remote team working from various locations worldwide.'
        },
        {
          q: 'What industries do you serve?',
          a: 'We serve a wide range of industries including healthcare, finance, e-commerce, education, real estate, manufacturing, and more. Our solutions are tailored to meet the specific needs of each industry.'
        }
      ]
    },
    {
      category: 'Services & Pricing',
      icon: '💰',
      questions: [
        {
          q: 'What services do you offer?',
          a: 'We offer web development, mobile app development, cloud solutions, AI/ML services, cybersecurity, and digital transformation consulting. Each service is customized to meet your specific business requirements.'
        },
        {
          q: 'How much do your services cost?',
          a: 'Our pricing varies based on project complexity, timeline, and specific requirements. We offer flexible pricing models including fixed-price projects, hourly rates, and dedicated team models. Contact us for a personalized quote.'
        },
        {
          q: 'Do you offer maintenance and support?',
          a: 'Yes, we provide ongoing maintenance and support for all our projects. We offer various support packages to ensure your application runs smoothly after launch.'
        },
        {
          q: 'What is your typical project timeline?',
          a: 'Project timelines vary based on scope and complexity. A simple website might take 4-6 weeks, while complex enterprise applications can take 3-6 months or more. We provide detailed timelines during the planning phase.'
        }
      ]
    },
    {
      category: 'Development Process',
      icon: '⚙️',
      questions: [
        {
          q: 'What is your development methodology?',
          a: 'We follow Agile methodology with iterative development cycles. This allows us to deliver working software quickly, get your feedback, and make adjustments throughout the process.'
        },
        {
          q: 'How do you ensure project quality?',
          a: 'We have a comprehensive quality assurance process including code reviews, automated testing, manual testing, and user acceptance testing. Our QA team works alongside developers to ensure the highest quality.'
        },
        {
          q: 'Can I see progress during development?',
          a: 'Absolutely! We provide regular updates, demos, and access to development environments so you can track progress in real-time. We use project management tools like Jira and Trello for transparency.'
        },
        {
          q: 'What happens after the project is completed?',
          a: 'After launch, we provide training, documentation, and ongoing support. We also offer maintenance packages to keep your application updated and secure.'
        }
      ]
    },
    {
      category: 'Technical Questions',
      icon: '💻',
      questions: [
        {
          q: 'What technologies do you use?',
          a: 'We use modern technologies including React, Node.js, Python, Java, Flutter, React Native, AWS, Azure, TensorFlow, and many more. We choose the best technology stack for each project.'
        },
        {
          q: 'Do you provide source code?',
          a: 'Yes, you own 100% of the source code. We provide complete code, documentation, and assets upon project completion.'
        },
        {
          q: 'How do you handle data security?',
          a: 'We follow industry best practices for security including encryption, secure authentication, regular security audits, and compliance with data protection regulations like GDPR.'
        },
        {
          q: 'Can you integrate with existing systems?',
          a: 'Yes, we specialize in integrating new solutions with your existing systems, databases, and third-party services through APIs and custom integrations.'
        }
      ]
    },
    {
      category: 'Client Collaboration',
      icon: '🤝',
      questions: [
        {
          q: 'How do we communicate during the project?',
          a: 'We use various communication channels including Slack, Microsoft Teams, Zoom, and email. We schedule regular meetings and provide daily/weekly updates based on your preference.'
        },
        {
          q: 'Do you sign NDAs?',
          a: 'Yes, we are happy to sign NDAs to protect your confidential information. Client confidentiality is our top priority.'
        },
        {
          q: 'Can I hire dedicated developers?',
          a: 'Yes, we offer dedicated development team models where you can hire our developers on a monthly basis. This is ideal for long-term projects.'
        },
        {
          q: 'What information do you need to start?',
          a: 'We start with a discovery phase where we gather requirements, understand your goals, and define project scope. This helps us provide accurate estimates and timelines.'
        }
      ]
    }
  ];

  const toggleItem = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const filteredFaqs = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
           q.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="faq-page"
    >
      {/* Search Bar */}
      <section className="faq-search-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="page-heading"
          >
            <h1>Frequently Asked <span className="gradient-text">Questions</span></h1>
            <p>Find answers to common questions about our services and process</p>
          </motion.div>

          <div className="faq-search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="faq-search-input"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="faq-content">
        <div className="container">
          {filteredFaqs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="faq-category"
            >
              <h2 className="category-title">
                <span className="category-icon">{category.icon}</span>
                {category.category}
              </h2>
              <div className="faq-list">
                {category.questions.map((item, questionIndex) => {
                  const key = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openItems[key];
                  
                  return (
                    <div key={questionIndex} className="faq-item">
                      <button
                        className={`faq-question ${isOpen ? 'open' : ''}`}
                        onClick={() => toggleItem(categoryIndex, questionIndex)}
                      >
                        <span>{item.q}</span>
                        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                      <motion.div
                        initial={false}
                        animate={{ height: isOpen ? 'auto' : 0 }}
                        transition={{ duration: 0.3 }}
                        className="faq-answer-wrapper"
                      >
                        <div className="faq-answer">
                          <p>{item.a}</p>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {filteredFaqs.length === 0 && (
            <div className="no-results">
              <h3>No questions found</h3>
              <p>Try searching with different keywords</p>
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="faq-contact">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="contact-card"
          >
            <h2>Still Have Questions?</h2>
            <p>Can't find the answer you're looking for? Please contact our support team.</p>
            <div className="contact-options">
              <Link to="/contact" className="btn btn-primary">
                Contact Us
              </Link>
              <a href="mailto:support@zustandtech.com" className="btn btn-outline">
                Email Support
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default FAQPage;