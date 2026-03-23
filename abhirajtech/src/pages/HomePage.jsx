import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import FeaturedProjects from '../components/home/FeaturedProjects';
import AboutPreview from '../components/home/AboutPreview';
import Testimonials from '../components/home/Testimonials';
import ContactSection from '../components/home/ContactSection';
import './HomePage.css';

const HomePage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="home-page"
    >
      <Hero />
      <Services />
      <FeaturedProjects />
      <AboutPreview />
      <Testimonials />
      <ContactSection />
    </motion.div>
  );
};

export default HomePage;