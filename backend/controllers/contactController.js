const Contact = require('../models/Contact');

// Submit contact form
exports.submitContact = async (req, res) => {
  try {
    console.log('='.repeat(50));
    console.log('CONTACT FORM RECEIVED');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    console.log('='.repeat(50));
    
    // Extract only the fields that match your schema
    const { name, email, phone, company, service, message, budget, timeline, source } = req.body;
    
    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and message are required fields'
      });
    }
    
    // Create contact with explicit field mapping
    const contactData = {
      name: name,
      email: email,
      phone: phone || 'Not provided',
      company: company || '',
      service: service || 'other',
      message: message,
      budget: budget || 'not-specified',
      timeline: timeline || 'not-specified',
      source: source || 'contact-page'
    };
    
    console.log('Creating contact with data:', contactData);
    
    const contact = new Contact(contactData);
    await contact.save();
    
    console.log('✅ Contact saved successfully with ID:', contact._id);
    
    res.status(201).json({
      success: true,
      message: 'Thank you for contacting us! We will get back to you soon.',
      data: contact
    });
  } catch (error) {
    console.error('❌ Error in submitContact:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    if (error.errors) {
      console.error('Validation errors:', JSON.stringify(error.errors, null, 2));
    }
    
    res.status(500).json({
      success: false,
      message: 'Error submitting form',
      error: error.message
    });
  }
};

// Submit popup inquiry
exports.submitInquiry = async (req, res) => {
  try {
    console.log('='.repeat(50));
    console.log('INQUIRY FORM RECEIVED');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    console.log('='.repeat(50));
    
    const Inquiry = require('../models/Inquiry');
    
    // Extract fields for inquiry
    const { name, email, phone, businessType, requirements, budget, timeline } = req.body;
    
    // Validate required fields
    if (!name || !email || !businessType) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and business type are required'
      });
    }
    
    const inquiryData = {
      name: name,
      email: email,
      phone: phone || 'Not provided',
      businessType: businessType || 'other',
      requirements: requirements || '',
      budget: budget || '',
      timeline: timeline || ''
    };
    
    const inquiry = new Inquiry(inquiryData);
    await inquiry.save();
    
    console.log('✅ Inquiry saved successfully:', inquiry._id);
    
    res.status(201).json({
      success: true,
      message: 'We\'ll contact you within 24 hours to discuss your project!',
      data: inquiry
    });
  } catch (error) {
    console.error('❌ Error in submitInquiry:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting inquiry',
      error: error.message
    });
  }
};

// Get all contacts (admin)
exports.getAllContacts = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};
    
    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Contact.countDocuments(query);
    
    res.json({
      success: true,
      data: contacts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error in getAllContacts:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching contacts',
      error: error.message
    });
  }
};

// Get single contact
exports.getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    res.json({ success: true, data: contact });
  } catch (error) {
    console.error('Error in getContact:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching contact',
      error: error.message
    });
  }
};

// Update contact status
exports.updateContactStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const contact = await Contact.findById(req.params.id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    
    contact.status = status || contact.status;
    if (notes) {
      if (!contact.notes) contact.notes = [];
      contact.notes.push({
        text: notes,
        addedBy: req.admin ? req.admin.username : 'admin',
        date: new Date()
      });
    }
    
    await contact.save();
    
    res.json({
      success: true,
      message: 'Contact updated successfully',
      data: contact
    });
  } catch (error) {
    console.error('Error in updateContactStatus:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating contact',
      error: error.message
    });
  }
};

// Delete contact
exports.deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({
      success: true,
      message: 'Contact deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteContact:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting contact',
      error: error.message
    });
  }
};