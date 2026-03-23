import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import './ServicesPage.css';

const ServicesPage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          const yOffset = -100;
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const services = [
    {
      id: 1,
      title: 'Web Development',
      anchorId: 'web-development',
      description: 'Custom web applications built with cutting-edge technologies.',
      icon: '💻',
      features: [
        'Responsive Web Design',
        'Progressive Web Apps',
        'E-commerce Solutions',
        'Content Management Systems',
        'API Development & Integration'
      ],
      color: '#0b2b5c'
    },
    {
      id: 2,
      title: 'Mobile App Development',
      anchorId: 'mobile-apps',
      description: 'Native and cross-platform mobile apps for iOS and Android.',
      icon: '📱',
      features: [
        'iOS & Android Apps',
        'React Native Development',
        'Flutter Development',
        'App Store Optimization',
        'Mobile UI/UX Design'
      ],
      color: '#00b4d8'
    },
    {
      id: 3,
      title: 'Cloud Solutions',
      anchorId: 'cloud-solutions',
      description: 'Scalable cloud infrastructure and deployment services.',
      icon: '☁️',
      features: [
        'Cloud Migration',
        'AWS/Azure/GCP Services',
        'DevOps & CI/CD',
        'Container Orchestration',
        'Serverless Architecture'
      ],
      color: '#ff6b6b'
    },
    {
      id: 4,
      title: 'AI & Machine Learning',
      anchorId: 'ai-ml',
      description: 'Intelligent solutions powered by cutting-edge AI technology.',
      icon: '🧠',
      features: [
        'Predictive Analytics',
        'Natural Language Processing',
        'Computer Vision',
        'Recommendation Systems',
        'Chatbots & Virtual Assistants'
      ],
      color: '#9c88ff'
    },
    {
      id: 5,
      title: 'Cybersecurity',
      anchorId: 'cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets.',
      icon: '🔒',
      features: [
        'Security Audits',
        'Penetration Testing',
        'Data Encryption',
        'Identity Management',
        'Compliance & Governance'
      ],
      color: '#20bf6b'
    },
    {
      id: 6,
      title: 'Digital Transformation',
      anchorId: 'digital-transformation',
      description: 'End-to-end digital transformation services for modern businesses.',
      icon: '🚀',
      features: [
        'Business Process Automation',
        'Digital Strategy Consulting',
        'Legacy System Modernization',
        'Enterprise Software Solutions',
        'Change Management'
      ],
      color: '#f39c12'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="services-page"
    >
      <section className="services-list">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="page-heading"
          >
            <h1>Our <span className="gradient-text">Services</span></h1>
            <p>We offer comprehensive software solutions tailored to your business needs</p>
          </motion.div>
          
          <div className="services-grid-detailed">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.anchorId}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="service-detailed-card"
                style={{ borderTopColor: service.color }}
              >
                <div className="service-detailed-header">
                  <span className="service-detailed-icon" style={{ background: `${service.color}20` }}>
                    {service.icon}
                  </span>
                  <h2 className="service-detailed-title">{service.title}</h2>
                </div>
                <p className="service-detailed-description">{service.description}</p>
                <ul className="service-detailed-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>
                      <FaCheckCircle className="feature-icon" style={{ color: service.color }} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to={`/contact`} className="service-detailed-link">
                  Get Started <FaArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="services-cta-content"
          >
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's discuss how our services can help you achieve your goals</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us Today <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default ServicesPage;