import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaSearch, FaMapMarkerAlt, FaClock, FaBriefcase, 
  FaDollarSign, FaHeart, FaUsers, FaRocket, 
  FaTrophy, FaCoffee, FaGamepad, FaArrowRight 
} from 'react-icons/fa';
import './CareerPage.css';

const CareerPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const departments = ['all', 'Engineering', 'Design', 'Product', 'Marketing', 'Sales', 'HR'];
  const locations = ['all', 'Bangalore', 'Mumbai', 'Delhi', 'Pune', 'Remote'];

  const jobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      department: 'Engineering',
      location: 'Bangalore',
      type: 'Full-time',
      experience: '3-5 years',
      salary: '15-25 LPA',
      description: 'We are looking for an experienced React developer to lead our frontend team.',
      requirements: [
        'Strong experience with React and Redux',
        'Knowledge of Next.js',
        'Experience with TypeScript',
        'Good understanding of web performance'
      ],
      benefits: ['Flexible hours', 'Health insurance', 'Stock options'],
      posted: '2 days ago',
      icon: '⚛️'
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Mumbai',
      type: 'Full-time',
      experience: '2-4 years',
      salary: '12-20 LPA',
      description: 'Join our design team to create beautiful and intuitive user experiences.',
      requirements: [
        'Proficiency in Figma and Adobe XD',
        'Experience with user research',
        'Portfolio showcasing design work',
        'Understanding of design systems'
      ],
      benefits: ['Creative environment', 'Design conferences', 'Flexible hours'],
      posted: '3 days ago',
      icon: '🎨'
    },
    {
      id: 3,
      title: 'Backend Engineer (Node.js)',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      experience: '4-6 years',
      salary: '18-28 LPA',
      description: 'Build scalable backend services and APIs for our growing platform.',
      requirements: [
        'Strong Node.js experience',
        'Knowledge of MongoDB and PostgreSQL',
        'Experience with microservices',
        'Understanding of cloud platforms (AWS)'
      ],
      benefits: ['Remote work', 'Home office setup', 'Learning budget'],
      posted: '1 week ago',
      icon: '⚙️'
    },
    {
      id: 4,
      title: 'Product Manager',
      department: 'Product',
      location: 'Bangalore',
      type: 'Full-time',
      experience: '3-6 years',
      salary: '20-30 LPA',
      description: 'Drive product strategy and roadmap for our core products.',
      requirements: [
        'Experience in B2B SaaS products',
        'Strong analytical skills',
        'Excellent communication',
        'Agile methodology experience'
      ],
      benefits: ['Product ownership', 'Leadership opportunities', 'ESOPs'],
      posted: '4 days ago',
      icon: '📊'
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Pune',
      type: 'Full-time',
      experience: '3-5 years',
      salary: '16-24 LPA',
      description: 'Manage and improve our cloud infrastructure and deployment pipelines.',
      requirements: [
        'Experience with AWS/Azure',
        'Knowledge of Kubernetes and Docker',
        'CI/CD pipeline expertise',
        'Infrastructure as Code (Terraform)'
      ],
      benefits: ['Latest tools', 'Training programs', 'Flexible shifts'],
      posted: '5 days ago',
      icon: '🚀'
    },
    {
      id: 6,
      title: 'Marketing Specialist',
      department: 'Marketing',
      location: 'Delhi',
      type: 'Full-time',
      experience: '2-4 years',
      salary: '8-15 LPA',
      description: 'Create and execute marketing campaigns to drive brand awareness.',
      requirements: [
        'Digital marketing experience',
        'Content creation skills',
        'SEO/SEM knowledge',
        'Analytics tools proficiency'
      ],
      benefits: ['Marketing budget', 'Workshops', 'Performance bonus'],
      posted: '1 week ago',
      icon: '📈'
    },
    {
      id: 7,
      title: 'HR Generalist',
      department: 'HR',
      location: 'Bangalore',
      type: 'Full-time',
      experience: '2-4 years',
      salary: '7-12 LPA',
      description: 'Support recruitment, employee engagement, and HR operations.',
      requirements: [
        'Recruitment experience',
        'Employee relations',
        'HR policies knowledge',
        'Excellent interpersonal skills'
      ],
      benefits: ['Work-life balance', 'Health benefits', 'Learning opportunities'],
      posted: '2 weeks ago',
      icon: '🤝'
    },
    {
      id: 8,
      title: 'Sales Development Representative',
      department: 'Sales',
      location: 'Mumbai',
      type: 'Full-time',
      experience: '1-3 years',
      salary: '6-12 LPA',
      description: 'Generate leads and build relationships with potential clients.',
      requirements: [
        'Sales experience',
        'Excellent communication',
        'CRM proficiency',
        'Target-driven mindset'
      ],
      benefits: ['High incentives', 'Career growth', 'Training'],
      posted: '3 days ago',
      icon: '💼'
    }
  ];

  const perks = [
    { icon: <FaHeart />, title: 'Health Insurance', description: 'Comprehensive coverage for you and family' },
    { icon: <FaRocket />, title: 'Learning Budget', description: '₹50,000/year for courses and conferences' },
    { icon: <FaCoffee />, title: 'Free Meals', description: 'Breakfast, lunch, and unlimited snacks' },
    { icon: <FaGamepad />, title: 'Fun Activities', description: 'Game nights, team outings, and more' },
    { icon: <FaTrophy />, title: 'Performance Bonus', description: 'Quarterly bonuses based on impact' },
    { icon: <FaUsers />, title: 'Great Culture', description: 'Collaborative and inclusive environment' }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || job.department === selectedDepartment;
    const matchesLocation = selectedLocation === 'all' || job.location === selectedLocation;
    return matchesSearch && matchesDepartment && matchesLocation;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="career-page"
    >
      {/* Why Join Us */}
      <section className="why-join-us">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="page-heading"
          >
            <h1>Join Our <span className="gradient-text">Team</span></h1>
            <p>Build the future with us. Explore exciting career opportunities at ZustandTech.</p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Why <span className="gradient-text">Join Us</span>
          </motion.h2>
          <div className="perks-grid">
            {perks.map((perk, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="perk-card"
              >
                <div className="perk-icon">{perk.icon}</div>
                <h3>{perk.title}</h3>
                <p>{perk.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="open-positions">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Open <span className="gradient-text">Positions</span>
          </motion.h2>

          {/* Filters */}
          <div className="job-filters">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <select 
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="filter-select"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="filter-select"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc}>
                    {loc === 'all' ? 'All Locations' : loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="jobs-grid">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="job-card"
              >
                <div className="job-icon">{job.icon}</div>
                <div className="job-content">
                  <h3>{job.title}</h3>
                  <div className="job-tags">
                    <span><FaBriefcase /> {job.department}</span>
                    <span><FaMapMarkerAlt /> {job.location}</span>
                    <span><FaClock /> {job.type}</span>
                    <span><FaDollarSign /> {job.salary}</span>
                  </div>
                  <p className="job-description">{job.description}</p>
                  <div className="job-requirements">
                    <h4>Requirements:</h4>
                    <ul>
                      {job.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="job-footer">
                    <span className="job-posted">Posted {job.posted}</span>
                    <Link to={`/careers/${job.id}`} className="apply-btn">
                      Apply Now <FaArrowRight />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="no-jobs">
              <h3>No positions found</h3>
              <p>Try adjusting your filters or check back later</p>
            </div>
          )}
        </div>
      </section>

      {/* Culture Section */}
      <section className="culture-section">
        <div className="container">
          <div className="culture-content">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="culture-text"
            >
              <h2>Our Culture</h2>
              <p>At zustandtech, we believe in fostering a culture of innovation, collaboration, and continuous learning. We're not just building software; we're building the future.</p>
              <ul className="culture-list">
                <li>✨ Innovative mindset</li>
                <li>🤝 Collaborative environment</li>
                <li>📚 Continuous learning</li>
                <li>⚖️ Work-life balance</li>
                <li>🌍 Global impact</li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="culture-image"
            >
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Team culture"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="career-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="cta-content"
          >
            <h2>Don't see the right position?</h2>
            <p>Send us your resume and we'll keep you in mind for future opportunities</p>
            <Link to="/contact" className="btn btn-primary">
              Send Resume <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default CareerPage;