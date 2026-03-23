import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import './TeamPage.css';

const TeamPage = () => {
  const team = [
    {
      name: 'Abhishek Yadav',
      position: 'Founder & CEO',
      image: '/abhi.png',
      bio: '1.5+ years of experience in software development and business strategy.',
      expertise: ['React', 'Node.js', 'Business Strategy'],
      social: {
        linkedin: 'https://linkedin.com/in/abhishek',
        twitter: 'https://twitter.com/abhishek',
        github: 'https://github.com/abhishek'
      }
    },
    {
      name: 'Anayatuallah',
      position: 'CTO',
      image: '/anayat.png',
      bio: 'Tech visionary with expertise in cloud architecture and AI/ML.',
      expertise: ['AWS', 'AI/ML', 'System Design'],
      social: {
        linkedin: 'https://linkedin.com/in/anayat',
        twitter: 'https://twitter.com/anayat',
        github: 'https://github.com/anayat'
      }
    },
    {
      name: 'Raju Chauhan',
      position: 'Lead Developer',
      image: '/raju.png',
      bio: 'Full-stack developer passionate about building scalable applications.',
      expertise: ['JavaScript', 'Python', 'DevOps'],
      social: {
        linkedin: 'https://linkedin.com/in/raju',
        twitter: 'https://twitter.com/raju',
        github: 'https://github.com/raju'
      }
    },
    {
      name: 'Arpit Gupta',
      position: 'UX Director',
      image: '/arpit.png',
      bio: 'Creative designer focused on creating intuitive user experiences.',
      expertise: ['UI/UX', 'Figma', 'User Research'],
      social: {
        linkedin: 'https://linkedin.com/in/arpit',
        twitter: 'https://twitter.com/arpit',
        github: 'https://github.com/arpit'
      }
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="team-page"
    >
      {/* Team Grid */}
      <section className="team-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="page-heading"
          >
            <h1>Our <span className="gradient-text">Team</span></h1>
            <p>Meet the talented people behind ZustandTech</p>
          </motion.div>

          <div className="team-grid-detailed">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="team-member-card"
              >
                <div className="member-image-wrapper">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="member-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x400?text=' + member.name.split(' ')[0];
                    }}
                  />
                  <div className="member-social">
                    {member.social.linkedin && (
                      <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-linkedin"></i>
                      </a>
                    )}
                    {member.social.twitter && (
                      <a href={member.social.twitter} target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-twitter"></i>
                      </a>
                    )}
                    {member.social.github && (
                      <a href={member.social.github} target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-github"></i>
                      </a>
                    )}
                  </div>
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="member-position">{member.position}</p>
                  <p className="member-bio">{member.bio}</p>
                  <div className="member-expertise">
                    {member.expertise.map((skill, i) => (
                      <span key={i} className="expertise-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="team-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="cta-content"
          >
            <h2>Want to join our team?</h2>
            <p>We're always looking for talented individuals to join us</p>
            <Link to="/careers" className="btn btn-primary">
              View Open Positions <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default TeamPage;