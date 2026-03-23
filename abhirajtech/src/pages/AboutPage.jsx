import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHeart, FaRocket, FaHandshake, FaLightbulb, FaArrowRight } from 'react-icons/fa';
import './AboutPage.css';

const AboutPage = () => {
  const values = [
    {
      icon: <FaHeart />,
      title: 'Passion',
      description: 'We are passionate about technology and innovation, putting our heart into every project.'
    },
    {
      icon: <FaRocket />,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, delivering high-quality solutions.'
    },
    {
      icon: <FaHandshake />,
      title: 'Integrity',
      description: 'We believe in honest, transparent relationships with our clients and partners.'
    },
    {
      icon: <FaLightbulb />,
      title: 'Innovation',
      description: 'We constantly explore new technologies and approaches to solve complex problems.'
    }
  ];

  const team = [
    {
      name: 'Abhishek Yadav',
      position: 'Founder & CEO',
      image: '/abhi.png',
      bio: '1.5+ years of experience in software development and business strategy.'
    },
    {
      name: 'Anayatuallah',
      position: 'CTO',
      image: '/anayat.png',
      bio: 'Tech visionary with expertise in cloud architecture and AI/ML.'
    },
    {
      name: 'Raju Chauhan',
      position: 'Lead Developer',
      image: '/raju.png',
      bio: 'Full-stack developer passionate about building scalable applications.'
    },
    {
      name: 'Arpit Gupta',
      position: 'UX Director',
      image: '/arpit.png',
      bio: 'Creative designer focused on creating intuitive user experiences.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="about-page"
    >
      <section className="about-story">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="page-heading"
          >
            <h1>About <span className="gradient-text">ZustandTech</span></h1>
            <p>Building the future through innovative software solutions</p>
          </motion.div>
          
          <div className="story-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="story-content"
            >
              <h2>Our Story</h2>
              <p>
                Founded in 2020, ZustandTech started with a simple mission: to help businesses 
                leverage technology for growth and success. What began as a small team of 
                passionate developers has grown into a full-service software development company 
                serving clients worldwide.
              </p>
              <p>
                Today, we're proud to have delivered over 100 successful projects across various 
                industries, from startups to enterprise-level organizations. Our commitment to 
                quality, innovation, and client satisfaction remains at the core of everything we do.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="story-image"
            >
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" 
                alt="Team collaboration"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Our Core <span className="gradient-text">Values</span>
          </motion.h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="value-card"
              >
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Meet Our <span className="gradient-text">Team</span>
          </motion.h2>
          <div className="team-grid">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="team-card"
              >
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p className="team-position">{member.position}</p>
                <p className="team-bio">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-cta-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="page-cta-content"
          >
            <h2>GET IN TOUCH</h2>
            <h3>Let's Connect</h3>
            <p>Ready to start your next project? Reach out to us and let's discuss how we can help.</p>
            <Link to="/contact" className="cta-button">
              Contact Us <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default AboutPage;