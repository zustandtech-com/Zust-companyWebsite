const Inquiry = require('../models/Inquiry');

// @desc    Submit popup inquiry
// @route   POST /api/contacts/inquiry
// @access  Public
exports.submitInquiry = async (req, res) => {
  try {
    const { name, email, phone, businessType, requirements, budget, timeline } = req.body;

    // Validation
    if (!name || !email || !phone || !businessType) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required fields'
      });
    }

    const inquiry = new Inquiry({
      name,
      email,
      phone,
      businessType,
      requirements: requirements || '',
      budget: budget || 'not-specified',
      timeline: timeline || 'not-specified',
      source: 'popup'
    });

    await inquiry.save();

    res.status(201).json({
      success: true,
      message: 'Thank you for your interest! We\'ll contact you within 24 hours to discuss your project.',
      data: {
        id: inquiry._id,
        name: inquiry.name,
        email: inquiry.email
      }
    });
  } catch (error) {
    console.error('Inquiry submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting inquiry. Please try again.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Get all inquiries (Admin only)
// @route   GET /api/contacts/inquiries
// @access  Private/Admin
exports.getAllInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort('-createdAt');
    
    const stats = {
      total: await Inquiry.countDocuments(),
      new: await Inquiry.countDocuments({ status: 'new' }),
      contacted: await Inquiry.countDocuments({ status: 'contacted' }),
      ecommerce: await Inquiry.countDocuments({ businessType: 'ecommerce' }),
      website: await Inquiry.countDocuments({ businessType: 'website' }),
      mobileApp: await Inquiry.countDocuments({ businessType: 'mobile-app' }),
      dataAnalytics: await Inquiry.countDocuments({ businessType: 'data-analytics' }),
      aiMl: await Inquiry.countDocuments({ businessType: 'ai-ml' }),
      cloud: await Inquiry.countDocuments({ businessType: 'cloud' })
    };

    res.json({
      success: true,
      data: inquiries,
      stats
    });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching inquiries',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};