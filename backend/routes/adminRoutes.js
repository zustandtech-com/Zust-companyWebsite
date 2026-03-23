const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Contact = require('../models/Contact');
const Inquiry = require('../models/Inquiry');
const Admin = require('../models/Admin');
const ExcelJS = require('exceljs');

// All routes below require authentication
router.use(auth);

// ========== DASHBOARD STATS ==========
router.get('/stats', async (req, res) => {
  try {
    const [
      totalContacts,
      newContacts,
      totalInquiries,
      newInquiries,
      paymentPending,
      paymentCompleted,
      recentContacts,
      recentInquiries
    ] = await Promise.all([
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Contact.countDocuments({ paymentStatus: 'pending' }),
      Contact.countDocuments({ paymentStatus: 'completed' }),
      Contact.find().sort('-createdAt').limit(5),
      Inquiry.find().sort('-createdAt').limit(5)
    ]);
    
    res.json({
      success: true,
      data: {
        contacts: {
          total: totalContacts,
          new: newContacts
        },
        inquiries: {
          total: totalInquiries,
          new: newInquiries
        },
        payments: {
          pending: paymentPending,
          completed: paymentCompleted
        },
        recent: {
          contacts: recentContacts,
          inquiries: recentInquiries
        }
      }
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ success: false, message: 'Error fetching stats' });
  }
});

// ========== CONTACT ROUTES ==========
router.get('/contacts', async (req, res) => {
  try {
    const { 
      status, 
      paymentStatus,
      page = 1, 
      limit = 20, 
      sort = '-createdAt',
      search = '' 
    } = req.query;
    
    // Build query
    const query = {};
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    
    // Add search functionality
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }
    
    const contacts = await Contact.find(query)
      .sort(sort)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await Contact.countDocuments(query);
    
    res.json({
      success: true,
      data: contacts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ success: false, message: 'Error fetching contacts' });
  }
});

// Get single contact
router.get('/contacts/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.json({ success: true, data: contact });
  } catch (error) {
    console.error('Get contact error:', error);
    res.status(500).json({ success: false, message: 'Error fetching contact' });
  }
});

// Update contact
router.patch('/contacts/:id', async (req, res) => {
  try {
    const updates = req.body;
    updates.updatedAt = Date.now();
    
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    );
    
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    
    res.json({ 
      success: true, 
      message: 'Contact updated successfully',
      data: contact 
    });
  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ success: false, message: 'Error updating contact' });
  }
});

// Add note to contact
router.post('/contacts/:id/notes', async (req, res) => {
  try {
    const { text } = req.body;
    
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    
    contact.notes.push({
      text,
      addedBy: req.admin.username,
      date: new Date()
    });
    
    await contact.save();
    
    res.json({ 
      success: true, 
      message: 'Note added successfully',
      data: contact 
    });
  } catch (error) {
    console.error('Add note error:', error);
    res.status(500).json({ success: false, message: 'Error adding note' });
  }
});

// Update payment status
router.patch('/contacts/:id/payment', async (req, res) => {
  try {
    const { paymentStatus, paymentAmount, paymentDate } = req.body;
    
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    
    contact.paymentStatus = paymentStatus || contact.paymentStatus;
    if (paymentAmount !== undefined) contact.paymentAmount = paymentAmount;
    if (paymentDate) contact.paymentDate = paymentDate;
    contact.updatedAt = Date.now();
    
    // If payment is completed, update status
    if (paymentStatus === 'completed') {
      contact.status = 'payment-received';
    }
    
    await contact.save();
    
    res.json({ 
      success: true, 
      message: 'Payment updated successfully',
      data: contact 
    });
  } catch (error) {
    console.error('Update payment error:', error);
    res.status(500).json({ success: false, message: 'Error updating payment' });
  }
});

// Delete contact
router.delete('/contacts/:id', async (req, res) => {
  try {
    if (req.admin.role === 'viewer') {
      return res.status(403).json({ success: false, message: 'Permission denied' });
    }
    
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    
    res.json({ success: true, message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({ success: false, message: 'Error deleting contact' });
  }
});

// ========== INQUIRY ROUTES ==========
router.get('/inquiries', async (req, res) => {
  try {
    const { 
      status, 
      paymentStatus,
      page = 1, 
      limit = 20, 
      sort = '-createdAt',
      search = '' 
    } = req.query;
    
    const query = {};
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { businessType: { $regex: search, $options: 'i' } }
      ];
    }
    
    const inquiries = await Inquiry.find(query)
      .sort(sort)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await Inquiry.countDocuments(query);
    
    res.json({
      success: true,
      data: inquiries,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get inquiries error:', error);
    res.status(500).json({ success: false, message: 'Error fetching inquiries' });
  }
});

// Get single inquiry
router.get('/inquiries/:id', async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, data: inquiry });
  } catch (error) {
    console.error('Get inquiry error:', error);
    res.status(500).json({ success: false, message: 'Error fetching inquiry' });
  }
});

// Update inquiry
router.patch('/inquiries/:id', async (req, res) => {
  try {
    const updates = req.body;
    updates.updatedAt = Date.now();
    
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    );
    
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    
    res.json({ 
      success: true, 
      message: 'Inquiry updated successfully',
      data: inquiry 
    });
  } catch (error) {
    console.error('Update inquiry error:', error);
    res.status(500).json({ success: false, message: 'Error updating inquiry' });
  }
});

// Add note to inquiry
router.post('/inquiries/:id/notes', async (req, res) => {
  try {
    const { text } = req.body;
    
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    
    inquiry.notes.push({
      text,
      addedBy: req.admin.username,
      date: new Date()
    });
    
    await inquiry.save();
    
    res.json({ 
      success: true, 
      message: 'Note added successfully',
      data: inquiry 
    });
  } catch (error) {
    console.error('Add note error:', error);
    res.status(500).json({ success: false, message: 'Error adding note' });
  }
});

// Update payment status for inquiry
router.patch('/inquiries/:id/payment', async (req, res) => {
  try {
    const { paymentStatus, paymentAmount, paymentDate } = req.body;
    
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    
    inquiry.paymentStatus = paymentStatus || inquiry.paymentStatus;
    if (paymentAmount !== undefined) inquiry.paymentAmount = paymentAmount;
    if (paymentDate) inquiry.paymentDate = paymentDate;
    inquiry.updatedAt = Date.now();
    
    if (paymentStatus === 'completed') {
      inquiry.status = 'payment-received';
    }
    
    await inquiry.save();
    
    res.json({ 
      success: true, 
      message: 'Payment updated successfully',
      data: inquiry 
    });
  } catch (error) {
    console.error('Update payment error:', error);
    res.status(500).json({ success: false, message: 'Error updating payment' });
  }
});

// Delete inquiry
router.delete('/inquiries/:id', async (req, res) => {
  try {
    if (req.admin.role === 'viewer') {
      return res.status(403).json({ success: false, message: 'Permission denied' });
    }
    
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    
    res.json({ success: true, message: 'Inquiry deleted successfully' });
  } catch (error) {
    console.error('Delete inquiry error:', error);
    res.status(500).json({ success: false, message: 'Error deleting inquiry' });
  }
});

// ========== EXCEL EXPORT ROUTES ==========
router.get('/export/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const { status, paymentStatus, from, to } = req.query;
    
    // Build query
    const query = {};
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    if (from || to) {
      query.createdAt = {};
      if (from) query.createdAt.$gte = new Date(from);
      if (to) query.createdAt.$lte = new Date(to);
    }
    
    // Get data
    let data = [];
    let worksheetName = '';
    let columns = [];
    
    if (type === 'contacts') {
      data = await Contact.find(query).sort('-createdAt');
      worksheetName = 'Contact Submissions';
      columns = [
        { header: 'Date', key: 'date', width: 20 },
        { header: 'Name', key: 'name', width: 25 },
        { header: 'Email', key: 'email', width: 30 },
        { header: 'Phone', key: 'phone', width: 20 },
        { header: 'Company', key: 'company', width: 25 },
        { header: 'Service', key: 'service', width: 20 },
        { header: 'Message', key: 'message', width: 40 },
        { header: 'Budget', key: 'budget', width: 15 },
        { header: 'Timeline', key: 'timeline', width: 15 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Payment Status', key: 'paymentStatus', width: 15 },
        { header: 'Payment Amount', key: 'paymentAmount', width: 15 },
        { header: 'Payment Date', key: 'paymentDate', width: 20 },
        { header: 'Source', key: 'source', width: 15 },
        { header: 'Notes', key: 'notes', width: 30 }
      ];
    } else if (type === 'inquiries') {
      data = await Inquiry.find(query).sort('-createdAt');
      worksheetName = 'Inquiry Submissions';
      columns = [
        { header: 'Date', key: 'date', width: 20 },
        { header: 'Name', key: 'name', width: 25 },
        { header: 'Email', key: 'email', width: 30 },
        { header: 'Phone', key: 'phone', width: 20 },
        { header: 'Business Type', key: 'businessType', width: 20 },
        { header: 'Requirements', key: 'requirements', width: 40 },
        { header: 'Budget', key: 'budget', width: 15 },
        { header: 'Timeline', key: 'timeline', width: 15 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Payment Status', key: 'paymentStatus', width: 15 },
        { header: 'Payment Amount', key: 'paymentAmount', width: 15 },
        { header: 'Payment Date', key: 'paymentDate', width: 20 },
        { header: 'Source', key: 'source', width: 15 },
        { header: 'Notes', key: 'notes', width: 30 }
      ];
    } else {
      return res.status(400).json({ success: false, message: 'Invalid export type' });
    }
    
    // Create workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(worksheetName);
    
    // Add title
    worksheet.mergeCells('A1', `${String.fromCharCode(64 + columns.length)}1`);
    const titleCell = worksheet.getCell('A1');
    titleCell.value = `${worksheetName} - Exported on ${new Date().toLocaleString()}`;
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center' };
    
    // Add columns
    worksheet.columns = columns;
    
    // Add data rows
    data.forEach(item => {
      const row = {
        date: item.createdAt ? new Date(item.createdAt).toLocaleString() : '',
        name: item.name || '',
        email: item.email || '',
        phone: item.phone || '',
        company: item.company || '',
        service: item.service || '',
        message: item.message || '',
        budget: item.budget || '',
        timeline: item.timeline || '',
        status: item.status || '',
        paymentStatus: item.paymentStatus || '',
        paymentAmount: item.paymentAmount || 0,
        paymentDate: item.paymentDate ? new Date(item.paymentDate).toLocaleString() : '',
        source: item.source || '',
        businessType: item.businessType || '',
        requirements: item.requirements || '',
        notes: item.notes ? item.notes.map(n => `${n.text} (${n.addedBy})`).join('; ') : ''
      };
      worksheet.addRow(row);
    });
    
    // Style header row
    const headerRow = worksheet.getRow(2);
    headerRow.eachCell(cell => {
      cell.font = { bold: true };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF4F81BD' }
      };
      cell.font = { color: { argb: 'FFFFFFFF' }, bold: true };
    });
    
    // Set response headers
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=${type}-export-${Date.now()}.xlsx`);
    
    // Write to response
    await workbook.xlsx.write(res);
    res.end();
    
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ success: false, message: 'Error exporting data' });
  }
});

// Export summary report
router.get('/export/summary', async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    
    // Summary Sheet
    const summarySheet = workbook.addWorksheet('Summary');
    
    // Get counts
    const [
      totalContacts,
      newContacts,
      contactedContacts,
      qualifiedContacts,
      doneContacts,
      totalInquiries,
      newInquiries,
      contactedInquiries,
      qualifiedInquiries,
      doneInquiries,
      paymentPending,
      paymentCompleted,
      totalPaymentAmount
    ] = await Promise.all([
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      Contact.countDocuments({ status: 'contacted' }),
      Contact.countDocuments({ status: 'qualified' }),
      Contact.countDocuments({ status: 'done' }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Inquiry.countDocuments({ status: 'contacted' }),
      Inquiry.countDocuments({ status: 'qualified' }),
      Inquiry.countDocuments({ status: 'done' }),
      Contact.countDocuments({ paymentStatus: 'pending' }),
      Contact.countDocuments({ paymentStatus: 'completed' }),
      Contact.aggregate([{ $group: { _id: null, total: { $sum: '$paymentAmount' } } }])
    ]);
    
    // Add summary data
    summarySheet.columns = [
      { header: 'Metric', key: 'metric', width: 30 },
      { header: 'Count', key: 'count', width: 15 },
      { header: 'Notes', key: 'notes', width: 40 }
    ];
    
    summarySheet.addRow({ metric: 'TOTAL CONTACTS', count: totalContacts });
    summarySheet.addRow({ metric: '  - New', count: newContacts });
    summarySheet.addRow({ metric: '  - Contacted', count: contactedContacts });
    summarySheet.addRow({ metric: '  - Qualified', count: qualifiedContacts });
    summarySheet.addRow({ metric: '  - Completed', count: doneContacts });
    summarySheet.addRow({ metric: '' });
    summarySheet.addRow({ metric: 'TOTAL INQUIRIES', count: totalInquiries });
    summarySheet.addRow({ metric: '  - New', count: newInquiries });
    summarySheet.addRow({ metric: '  - Contacted', count: contactedInquiries });
    summarySheet.addRow({ metric: '  - Qualified', count: qualifiedInquiries });
    summarySheet.addRow({ metric: '  - Completed', count: doneInquiries });
    summarySheet.addRow({ metric: '' });
    summarySheet.addRow({ metric: 'PAYMENTS', count: '' });
    summarySheet.addRow({ metric: '  - Pending', count: paymentPending });
    summarySheet.addRow({ metric: '  - Completed', count: paymentCompleted });
    summarySheet.addRow({ metric: '  - Total Amount', count: `$${totalPaymentAmount[0]?.total || 0}` });
    
    // Style header
    summarySheet.getRow(1).eachCell(cell => {
      cell.font = { bold: true, size: 12 };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF4472C4' }
      };
      cell.font = { color: { argb: 'FFFFFFFF' }, bold: true };
    });
    
    // Set response headers
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=summary-report-${Date.now()}.xlsx`);
    
    await workbook.xlsx.write(res);
    res.end();
    
  } catch (error) {
    console.error('Summary export error:', error);
    res.status(500).json({ success: false, message: 'Error exporting summary' });
  }
});

module.exports = router;