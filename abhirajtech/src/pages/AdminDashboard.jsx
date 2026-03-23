import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUsers, FaEnvelope, FaChartBar, FaSignOutAlt,
  FaSearch, FaFilter, FaDownload, FaEye, FaTrash,
  FaMoneyBill, FaStickyNote, FaFileExcel, FaDollarSign
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Admin.css';

const AdminDashboard = ({ token, setToken }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [contacts, setContacts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [paymentData, setPaymentData] = useState({
    paymentStatus: 'pending',
    paymentAmount: 0,
    paymentDate: new Date().toISOString().split('T')[0]
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [user, setUser] = useState(null);
  const [exportLoading, setExportLoading] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const userStr = localStorage.getItem('adminUser');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  useEffect(() => {
    if (token) {
      if (activeTab === 'dashboard') {
        fetchStats();
      } else {
        fetchData();
      }
    }
  }, [token, activeTab, currentPage, statusFilter, paymentFilter, searchTerm]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const endpoint = activeTab === 'contacts' ? 'contacts' : 'inquiries';
      const params = new URLSearchParams({
        page: currentPage,
        limit: 20,
        sort: '-createdAt'
      });
      
      if (statusFilter) params.append('status', statusFilter);
      if (paymentFilter) params.append('paymentStatus', paymentFilter);
      if (searchTerm) params.append('search', searchTerm);
      
      const response = await axios.get(
        `http://localhost:5020/api/admin/${endpoint}?${params}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (activeTab === 'contacts') {
        setContacts(response.data.data);
      } else {
        setInquiries(response.data.data);
      }
      
      setTotalPages(response.data.pagination?.pages || 1);
    } catch (error) {
      console.error('Fetch error:', error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:5020/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Stats error:', error);
      setLoading(false);
    }
  };

  const updateItem = async (id, updates) => {
    try {
      const endpoint = activeTab === 'contacts' ? 'contacts' : 'inquiries';
      const response = await axios.patch(
        `http://localhost:5020/api/admin/${endpoint}/${id}`,
        updates,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        fetchData();
        fetchStats();
        return true;
      }
    } catch (error) {
      console.error('Update error:', error);
      return false;
    }
  };

  const addNote = async (id) => {
    if (!noteText.trim()) return;
    
    try {
      const endpoint = activeTab === 'contacts' ? 'contacts' : 'inquiries';
      const response = await axios.post(
        `http://localhost:5020/api/admin/${endpoint}/${id}/notes`,
        { text: noteText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        setNoteText('');
        setShowNoteModal(false);
        fetchData();
      }
    } catch (error) {
      console.error('Add note error:', error);
    }
  };

  const updatePayment = async (id) => {
    try {
      const endpoint = activeTab === 'contacts' ? 'contacts' : 'inquiries';
      const response = await axios.patch(
        `http://localhost:5020/api/admin/${endpoint}/${id}/payment`,
        paymentData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        setShowPaymentModal(false);
        fetchData();
        fetchStats();
      }
    } catch (error) {
      console.error('Payment update error:', error);
    }
  };

  const deleteItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) return;
    
    try {
      const endpoint = activeTab === 'contacts' ? 'contacts' : 'inquiries';
      const response = await axios.delete(
        `http://localhost:5020/api/admin/${endpoint}/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        fetchData();
        fetchStats();
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const exportToExcel = async (type) => {
    setExportLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      if (paymentFilter) params.append('paymentStatus', paymentFilter);
      
      const response = await axios.get(
        `http://localhost:5020/api/admin/export/${type}?${params}`,
        { 
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob'
        }
      );
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${type}-export-${Date.now()}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
    } catch (error) {
      console.error('Export error:', error);
      alert('Error exporting data');
    } finally {
      setExportLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setToken(null);
    navigate('/admin/login');
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  const getStatusBadge = (status) => {
    const config = {
      'new': { color: '#007bff', label: 'New' },
      'contacted': { color: '#ffc107', label: 'Contacted' },
      'qualified': { color: '#28a745', label: 'Qualified' },
      'proposal': { color: '#17a2b8', label: 'Proposal' },
      'negotiation': { color: '#6f42c1', label: 'Negotiation' },
      'done': { color: '#28a745', label: 'Done' },
      'payment-pending': { color: '#fd7e14', label: 'Payment Pending' },
      'payment-received': { color: '#20c997', label: 'Payment Received' },
      'cancelled': { color: '#dc3545', label: 'Cancelled' }
    };
    
    const { color, label } = config[status] || { color: '#6c757d', label: status };
    
    return (
      <span className="status-badge" style={{ backgroundColor: color }}>
        {label}
      </span>
    );
  };

  const getPaymentBadge = (status) => {
    const colors = {
      'pending': '#ffc107',
      'partial': '#17a2b8',
      'completed': '#28a745',
      'refunded': '#dc3545'
    };
    
    return (
      <span className="payment-badge" style={{ backgroundColor: colors[status] || '#6c757d' }}>
        {status}
      </span>
    );
  };

  // FIXED: Define filteredData here
  const currentData = activeTab === 'contacts' ? contacts : inquiries;
  
  const filteredData = currentData.filter(item => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      item.name?.toLowerCase().includes(searchLower) ||
      item.email?.toLowerCase().includes(searchLower) ||
      item.phone?.toLowerCase().includes(searchLower) ||
      (activeTab === 'contacts' ? 
        item.company?.toLowerCase().includes(searchLower) :
        item.businessType?.toLowerCase().includes(searchLower)
      )
    );
  });

  if (!token) {
    navigate('/admin/login');
    return null;
  }

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <FaChartBar />
            <h3>Admin Panel</h3>
          </div>
          {user && (
            <div className="user-info">
              <p className="user-name">{user.username}</p>
              <p className="user-role">{user.role}</p>
            </div>
          )}
        </div>
        
        <nav className="sidebar-nav">
          <button 
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveTab('dashboard')}
          >
            <FaChartBar /> Dashboard
            {stats && (
              <span className="badge">{stats.contacts?.new + stats.inquiries?.new}</span>
            )}
          </button>
          
          <button 
            className={activeTab === 'contacts' ? 'active' : ''}
            onClick={() => {
              setActiveTab('contacts');
              setCurrentPage(1);
            }}
          >
            <FaUsers /> Contacts
            {stats?.contacts?.new > 0 && (
              <span className="badge">{stats.contacts.new}</span>
            )}
          </button>
          
          <button 
            className={activeTab === 'inquiries' ? 'active' : ''}
            onClick={() => {
              setActiveTab('inquiries');
              setCurrentPage(1);
            }}
          >
            <FaEnvelope /> Inquiries
            {stats?.inquiries?.new > 0 && (
              <span className="badge">{stats.inquiries.new}</span>
            )}
          </button>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-title">
            <h1>
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'contacts' && 'Contact Form Submissions'}
              {activeTab === 'inquiries' && 'Inquiry Form Submissions'}
            </h1>
          </div>
          
          <div className="header-actions">
            {activeTab !== 'dashboard' && (
              <>
                <div className="search-box">
                  <FaSearch />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="filter-select"
                >
                  <option value="">All Status</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="proposal">Proposal</option>
                  <option value="negotiation">Negotiation</option>
                  <option value="done">Done</option>
                  <option value="payment-pending">Payment Pending</option>
                  <option value="payment-received">Payment Received</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <select 
                  value={paymentFilter} 
                  onChange={(e) => setPaymentFilter(e.target.value)}
                  className="filter-select"
                >
                  <option value="">All Payments</option>
                  <option value="pending">Pending</option>
                  <option value="partial">Partial</option>
                  <option value="completed">Completed</option>
                  <option value="refunded">Refunded</option>
                </select>

                <button 
                  className="export-btn"
                  onClick={() => exportToExcel(activeTab)}
                  disabled={exportLoading}
                >
                  <FaFileExcel /> 
                  {exportLoading ? 'Exporting...' : 'Export Excel'}
                </button>
              </>
            )}
          </div>
        </header>

        <div className="dashboard-content">
          {activeTab === 'dashboard' && stats && (
            <div className="dashboard-stats">
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon contacts-icon">
                    <FaUsers />
                  </div>
                  <div className="stat-details">
                    <h3>Total Contacts</h3>
                    <p className="stat-number">{stats.contacts?.total || 0}</p>
                    <span className="stat-badge new">
                      {stats.contacts?.new || 0} new
                    </span>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon inquiries-icon">
                    <FaEnvelope />
                  </div>
                  <div className="stat-details">
                    <h3>Total Inquiries</h3>
                    <p className="stat-number">{stats.inquiries?.total || 0}</p>
                    <span className="stat-badge new">
                      {stats.inquiries?.new || 0} new
                    </span>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon payment-icon">
                    <FaDollarSign />
                  </div>
                  <div className="stat-details">
                    <h3>Payments</h3>
                    <p className="stat-number">{stats.payments?.pending || 0} pending</p>
                    <span className="stat-badge completed">
                      {stats.payments?.completed || 0} completed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'dashboard' && (
            <>
              {loading ? (
                <div className="loading-spinner">
                  <div className="spinner"></div>
                  <p>Loading data...</p>
                </div>
              ) : (
                <>
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          {activeTab === 'contacts' ? (
                            <>
                              <th>Company</th>
                              <th>Service</th>
                              <th>Message</th>
                            </>
                          ) : (
                            <>
                              <th>Business Type</th>
                              <th>Requirements</th>
                            </>
                          )}
                          <th>Status</th>
                          <th>Payment</th>
                          <th>Amount</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredData.map(item => (
                          <tr key={item._id}>
                            <td>{formatDate(item.createdAt)}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.phone}</td>
                            {activeTab === 'contacts' ? (
                              <>
                                <td>{item.company || '-'}</td>
                                <td>{item.service}</td>
                                <td className="message-cell">{item.message?.substring(0, 30)}...</td>
                              </>
                            ) : (
                              <>
                                <td>{item.businessType}</td>
                                <td className="message-cell">{item.requirements || '-'}</td>
                              </>
                            )}
                            <td>{getStatusBadge(item.status)}</td>
                            <td>{getPaymentBadge(item.paymentStatus)}</td>
                            <td>{formatCurrency(item.paymentAmount)}</td>
                            <td>
                              <div className="action-buttons">
                                <button 
                                  onClick={() => {
                                    setSelectedItem(item);
                                    setShowDetails(true);
                                  }}
                                  className="action-btn view"
                                  title="View Details"
                                >
                                  <FaEye />
                                </button>
                                
                                <button 
                                  onClick={() => {
                                    setSelectedItem(item);
                                    setPaymentData({
                                      paymentStatus: item.paymentStatus,
                                      paymentAmount: item.paymentAmount,
                                      paymentDate: item.paymentDate ? 
                                        new Date(item.paymentDate).toISOString().split('T')[0] : 
                                        new Date().toISOString().split('T')[0]
                                    });
                                    setShowPaymentModal(true);
                                  }}
                                  className="action-btn payment"
                                  title="Update Payment"
                                >
                                  <FaMoneyBill />
                                </button>
                                
                                <button 
                                  onClick={() => {
                                    setSelectedItem(item);
                                    setShowNoteModal(true);
                                  }}
                                  className="action-btn note"
                                  title="Add Note"
                                >
                                  <FaStickyNote />
                                </button>
                                
                                {user?.role !== 'viewer' && (
                                  <button 
                                    onClick={() => deleteItem(item._id)}
                                    className="action-btn delete"
                                    title="Delete"
                                  >
                                    <FaTrash />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    
                    {filteredData.length === 0 && (
                      <div className="no-data">
                        <p>No data found</p>
                      </div>
                    )}
                  </div>

                  {/* Pagination */}
                  <div className="pagination">
                    <button 
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="page-btn"
                    >
                      Previous
                    </button>
                    
                    <div className="page-info">
                      <span>Page {currentPage} of {totalPages}</span>
                    </div>
                    
                    <button 
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="page-btn"
                    >
                      Next
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {showDetails && selectedItem && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDetails(false)}
          >
            <motion.div 
              className="modal-content details-modal"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Details</h2>
                <button onClick={() => setShowDetails(false)} className="close-btn">×</button>
              </div>
              
              <div className="modal-body">
                <div className="details-grid">
                  {Object.entries(selectedItem).map(([key, value]) => {
                    if (key === '_id' || key === '__v' || key === 'notes') return null;
                    
                    let displayValue = value;
                    if (key.includes('At') && value) {
                      displayValue = formatDate(value);
                    } else if (key === 'paymentAmount') {
                      displayValue = formatCurrency(value);
                    } else if (typeof value === 'object') {
                      displayValue = JSON.stringify(value);
                    }
                    
                    return (
                      <div key={key} className="detail-row">
                        <strong>{key}:</strong>
                        <span>{displayValue || '-'}</span>
                      </div>
                    );
                  })}
                </div>
                
                {selectedItem.notes && selectedItem.notes.length > 0 && (
                  <div className="notes-section">
                    <h3>Notes</h3>
                    <div className="notes-list">
                      {selectedItem.notes.map((note, index) => (
                        <div key={index} className="note-item">
                          <p>{note.text}</p>
                          <small>
                            Added by {note.addedBy} on {formatDate(note.date)}
                          </small>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && selectedItem && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPaymentModal(false)}
          >
            <motion.div 
              className="modal-content payment-modal"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Update Payment</h2>
                <button onClick={() => setShowPaymentModal(false)} className="close-btn">×</button>
              </div>
              
              <div className="modal-body">
                <div className="form-group">
                  <label>Payment Status</label>
                  <select
                    value={paymentData.paymentStatus}
                    onChange={(e) => setPaymentData({...paymentData, paymentStatus: e.target.value})}
                  >
                    <option value="pending">Pending</option>
                    <option value="partial">Partial</option>
                    <option value="completed">Completed</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Payment Amount ($)</label>
                  <input
                    type="number"
                    value={paymentData.paymentAmount}
                    onChange={(e) => setPaymentData({...paymentData, paymentAmount: parseFloat(e.target.value)})}
                    min="0"
                    step="0.01"
                  />
                </div>
                
                <div className="form-group">
                  <label>Payment Date</label>
                  <input
                    type="date"
                    value={paymentData.paymentDate}
                    onChange={(e) => setPaymentData({...paymentData, paymentDate: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="modal-footer">
                <button onClick={() => setShowPaymentModal(false)} className="cancel-btn">
                  Cancel
                </button>
                <button onClick={() => updatePayment(selectedItem._id)} className="save-btn">
                  Update Payment
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Note Modal */}
      <AnimatePresence>
        {showNoteModal && selectedItem && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowNoteModal(false)}
          >
            <motion.div 
              className="modal-content note-modal"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Add Note</h2>
                <button onClick={() => setShowNoteModal(false)} className="close-btn">×</button>
              </div>
              
              <div className="modal-body">
                <div className="form-group">
                  <label>Note</label>
                  <textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Enter your note here..."
                    rows="4"
                  />
                </div>
              </div>
              
              <div className="modal-footer">
                <button onClick={() => setShowNoteModal(false)} className="cancel-btn">
                  Cancel
                </button>
                <button onClick={() => addNote(selectedItem._id)} className="save-btn">
                  Add Note
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;