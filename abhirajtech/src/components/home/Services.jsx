import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCode, FaMobile, FaCloud, FaBrain, FaShieldAlt, FaChartLine, FaArrowRight } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks like React, Node.js, and more.',
      color: '#0b2b5c'
    },
    {
      icon: <FaMobile />,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      color: '#00b4d8'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment services on AWS, Azure, and GCP.',
      color: '#ff6b6b'
    },
    {
      icon: <FaBrain />,
      title: 'AI & Machine Learning',
      description: 'Intelligent solutions powered by cutting-edge AI technology.',
      color: '#9c88ff'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets.',
      color: '#20bf6b'
    },
    {
      icon: <FaChartLine />,
      title: 'Digital Transformation',
      description: 'End-to-end digital transformation services for modern businesses.',
      color: '#f39c12'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <span className="section-subtitle">Our Services</span>
          <h2 className="section-title">
            Comprehensive Software <span className="gradient-text">Solutions</span>
          </h2>
          <p className="section-description">
            We offer a wide range of software development services to help your business thrive in the digital age.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="service-card"
              whileHover={{ y: -10 }}
            >
              <div className="service-icon" style={{ background: `linear-gradient(135deg, ${service.color}20, ${service.color}40)` }}>
                <span style={{ color: service.color }}>{service.icon}</span>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <Link to={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`} className="service-link">
                Learn More <span className="link-arrow">→</span>
              </Link>
              <div className="service-shape" style={{ background: `linear-gradient(135deg, ${service.color}, transparent)` }}></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="services-cta"
        >
          <Link to="/services" className="btn btn-primary">
            View All Services <FaArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;