import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaArrowRight } from 'react-icons/fa';
import axios from 'axios';
import './PopupInquiry.css';

const PopupInquiry = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    requirements: '',
    budget: '',
    timeline: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [step, setStep] = useState(1);
  
  // Use refs to track state without causing re-renders
  const popupCountRef = useRef(0);
  const timerRef = useRef(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    // Check if user has already submitted the form
    const hasSubmitted = localStorage.getItem('inquirySubmitted');
    
    if (hasSubmitted === 'true') {
      // User already submitted, don't show popup again
      return;
    }

    // Clear any existing timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Get the current attempt count
    const currentAttempt = parseInt(localStorage.getItem('popupAttempt') || '0');
    popupCountRef.current = currentAttempt;

    // Calculate delay based on attempt count
    let delay = 3000; // First attempt: 3 seconds
    
    if (currentAttempt === 1) {
      delay = 10000; // Second attempt: 10 seconds
    } else if (currentAttempt >= 2) {
      delay = 20000; // Third and subsequent attempts: 20 seconds
    }

    // Set timer to show popup
    timerRef.current = setTimeout(() => {
      if (!hasOpenedRef.current && !isOpen) {
        setIsOpen(true);
        hasOpenedRef.current = true;
        
        // Increment attempt count
        const newAttempt = currentAttempt + 1;
        localStorage.setItem('popupAttempt', newAttempt.toString());
        popupCountRef.current = newAttempt;
      }
    }, delay);

    // Cleanup timer on unmount
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isOpen]); // Re-run when isOpen changes

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });
    
    try {
      const response = await axios.post('http://localhost:5020/api/inquiries', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        businessType: formData.businessType,
        requirements: formData.requirements,
        budget: formData.budget || 'not-specified',
        timeline: formData.timeline || 'not-specified',
        source: 'popup'
      });

      setMessage({
        text: response.data.message || 'Thank you! We\'ll contact you within 24 hours to discuss your project.',
        type: 'success'
      });

      // Store in localStorage that user has submitted (permanent)
      localStorage.setItem('inquirySubmitted', 'true');
      
      // Clear attempt count since user submitted
      localStorage.removeItem('popupAttempt');

      // Clear form
      setFormData({
        name: '',
        email: '',
        phone: '',
        businessType: '',
        requirements: '',
        budget: '',
        timeline: ''
      });

      // Close popup after 3 seconds
      setTimeout(() => {
        setIsOpen(false);
        setMessage({ text: '', type: '' });
        setStep(1);
        hasOpenedRef.current = false; // Reset for next time (though it won't open again)
      }, 3000);

    } catch (error) {
      setMessage({
        text: error.response?.data?.message || 'Something went wrong. Please try again.',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setStep(1);
    setMessage({ text: '', type: '' });
    
    // When user manually closes, we still want the popup to show again later
    // So we don't reset hasOpenedRef completely, but we allow it to open again after delay
    setTimeout(() => {
      hasOpenedRef.current = false;
    }, 1000); // Small delay to prevent immediate reopening
  };

  const nextStep = () => {
    if (step === 1) {
      // Validate first step
      if (!formData.name || !formData.email || !formData.phone) {
        setMessage({
          text: 'Please fill in all required fields',
          type: 'error'
        });
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        return;
      }
      setStep(2);
    }
  };

  const prevStep = () => {
    setStep(1);
  };

  const businessTypes = [
    { value: 'ecommerce', label: '🛍️ E-commerce Website' },
    { value: 'website', label: '🌐 Business Website' },
    { value: 'mobile-app', label: '📱 Mobile App' },
    { value: 'data-analytics', label: '📊 Data Analytics' },
    { value: 'ai-ml', label: '🤖 AI/ML Solution' },
    { value: 'cloud', label: '☁️ Cloud Solution' },
    { value: 'other', label: '✨ Other' }
  ];

  const budgetOptions = [
    { value: '<10k', label: 'Less than $10k' },
    { value: '10k-25k', label: '$10k - $25k' },
    { value: '25k-50k', label: '$25k - $50k' },
    { value: '50k-100k', label: '$50k - $100k' },
    { value: '100k+', label: '$100k+' }
  ];

  const timelineOptions = [
    { value: 'immediate', label: 'Immediate (ASAP)' },
    { value: '1-3-months', label: '1-3 Months' },
    { value: '3-6-months', label: '3-6 Months' },
    { value: '6+months', label: '6+ Months' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="popup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="popup-container"
            initial={{ scale: 0.8, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 50, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="popup-close" onClick={handleClose}>
              <FaTimes />
            </button>

            {/* Progress Bar */}
            <div className="popup-progress">
              <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
                <span className="step-number">1</span>
                <span className="step-label">Basic Info</span>
              </div>
              <div className={`progress-line ${step >= 2 ? 'active' : ''}`}></div>
              <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
                <span className="step-number">2</span>
                <span className="step-label">Project Details</span>
              </div>
            </div>

            {/* Header */}
            <div className="popup-header">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="popup-icon"
              >
                🚀
              </motion.div>
              <h2>Need a Software Solution?</h2>
              <p>Get a free consultation and quote for your project</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="popup-form">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="form-step"
                  >
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>

                    <motion.button
                      type="button"
                      className="next-btn"
                      onClick={nextStep}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Next Step <FaArrowRight />
                    </motion.button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="form-step"
                  >
                    <div className="form-group">
                      <label>What type of project? *</label>
                      <select
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select project type</option>
                        {businessTypes.map(type => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Budget Range</label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                        >
                          <option value="">Select budget</option>
                          {budgetOptions.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Timeline</label>
                        <select
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleChange}
                        >
                          <option value="">Select timeline</option>
                          {timelineOptions.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Project Requirements</label>
                      <textarea
                        name="requirements"
                        value={formData.requirements}
                        onChange={handleChange}
                        placeholder="Tell us briefly about your project..."
                        rows="3"
                      ></textarea>
                    </div>

                    <div className="form-actions">
                      <button type="button" className="back-btn" onClick={prevStep}>
                        Back
                      </button>
                      <motion.button
                        type="submit"
                        className="submit-btn"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={loading}
                      >
                        {loading ? 'Submitting...' : 'Get Free Consultation'}
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {message.text && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`popup-message ${message.type}`}
                >
                  {message.text}
                </motion.div>
              )}
            </form>

            {/* Footer */}
            <div className="popup-footer">
              <p>✨ No spam. We'll get back to you within 24 hours</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PopupInquiry;