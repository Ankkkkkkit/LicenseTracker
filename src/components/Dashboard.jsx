import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardService from '../service/DashboardService';
import LicenseService from '../service/LicenseService';

const StatCard = ({ title, value, icon, color, linkTo, trend }) => (
  <Link to={linkTo} className="col-md-6 col-xl-3 mb-4 text-decoration-none">
    <div className={`stat-card card h-100 border-0 shadow-hover`}>
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className={`stat-icon stat-icon-${color}`}>
            <i className={`fas ${icon}`}></i>
          </div>
          {trend && (
            <span className={`badge bg-${trend > 0 ? 'success' : 'danger'} bg-opacity-10 text-${trend > 0 ? 'success' : 'danger'}`}>
              <i className={`fas fa-arrow-${trend > 0 ? 'up' : 'down'} me-1`}></i>
              {Math.abs(trend)}%
            </span>
          )}
        </div>
        <div className="stat-content">
          <h6 className="text-muted text-uppercase mb-2 fw-semibold small">{title}</h6>
          <h2 className="mb-0 fw-bold">{value}</h2>
        </div>
      </div>
      <div className={`stat-footer bg-${color} bg-opacity-10`}>
        <small className={`text-${color} fw-semibold`}>View Details →</small>
      </div>
    </div>
  </Link>
);

const LoadingSkeleton = () => (
  <div className="container-fluid mt-4">
    <div className="d-flex justify-content-between mb-4">
      <div className="skeleton skeleton-title"></div>
      <div className="skeleton skeleton-button"></div>
    </div>
    <div className="row">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="col-md-6 col-xl-3 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="skeleton skeleton-icon mb-3"></div>
              <div className="skeleton skeleton-text mb-2"></div>
              <div className="skeleton skeleton-number"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [expiringLicenses, setExpiringLicenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const statsPromise = DashboardService.getDashboardStats();
      const licensesPromise = LicenseService.getLicenses(0, 5, 'expiring_soon');

      const [statsRes, licensesRes] = await Promise.all([statsPromise, licensesPromise]);

      setStats(statsRes.data);
      setExpiringLicenses(licensesRes.data.content);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const getExpiryInfo = (dateString) => {
    if (!dateString) return { text: 'N/A', colorClass: '', days: null };
    const expiryDate = new Date(dateString);
    const today = new Date();
    const diffTime = expiryDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let colorClass = '';
    let badgeClass = '';
    if (diffDays <= 0) {
      colorClass = 'text-danger';
      badgeClass = 'bg-danger';
    } else if (diffDays <= 7) {
      colorClass = 'text-danger';
      badgeClass = 'bg-danger';
    } else if (diffDays <= 30) {
      colorClass = 'text-warning';
      badgeClass = 'bg-warning';
    } else {
      colorClass = 'text-success';
      badgeClass = 'bg-success';
    }

    return {
      text: expiryDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      colorClass,
      badgeClass,
      days: diffDays,
      isExpired: diffDays <= 0
    };
  };

  const getUsageStatus = (usageCount, maxUsage) => {
    if (!maxUsage) return 'default';
    const percentage = (usageCount / maxUsage) * 100;
    if (percentage >= 90) return 'danger';
    if (percentage >= 75) return 'warning';
    return 'success';
  };

  if (loading) return <LoadingSkeleton />;
  
  if (error) {
    return (
      <div className="container-fluid mt-4">
        <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center" role="alert">
          <i className="fas fa-exclamation-circle fa-2x me-3"></i>
          <div>
            <h5 className="alert-heading mb-1">Error Loading Dashboard</h5>
            <p className="mb-0">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="dashboard-container container-fluid mt-4 px-4">
      {/* Page Header */}
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4 pb-3">
        <div>
          <h1 className="h3 mb-1 fw-bold text-dark">Dashboard Overview</h1>
          <p className="text-muted mb-0">
            <i className="far fa-clock me-1"></i>
            Last updated: {new Date().toLocaleString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
        <button 
          onClick={() => fetchData()} 
          className="btn btn-outline-secondary btn-sm"
          title="Refresh Dashboard"
        >
          <i className="fas fa-sync-alt me-2"></i>Refresh
        </button>
      </div>

      {/* Stat Cards Row */}
      <div className="row g-4 mb-4">
        <StatCard 
          title="Total Devices" 
          value={stats?.totalDevices ?? '...'} 
          icon="fa-server" 
          color="primary" 
          linkTo="/devices"
        />
        <StatCard 
          title="Total Licenses" 
          value={stats?.totalLicenses ?? '...'} 
          icon="fa-id-card" 
          color="success" 
          linkTo="/licenses"
        />
        <StatCard 
          title="Devices at Risk" 
          value={stats?.devicesAtRisk ?? '...'} 
          icon="fa-exclamation-triangle" 
          color="warning" 
          linkTo="/devices"
        />
        <StatCard 
          title="Expiring Soon" 
          value={stats?.licensesExpiringSoon ?? '...'} 
          icon="fa-hourglass-half" 
          color="danger" 
          linkTo="/licenses"
        />
      </div>

      {/* Expiring Licenses Table */}
      <div className="row">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 py-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1 fw-bold">
                    <i className="fas fa-calendar-times text-danger me-2"></i>
                    Licenses Expiring Soon
                  </h5>
                  <p className="text-muted small mb-0">Monitor and renew licenses before expiration</p>
                </div>
                <Link to="/licenses" className="btn btn-sm btn-primary">
                  View All <i className="fas fa-arrow-right ms-1"></i>
                </Link>
              </div>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 modern-table">
                  <thead>
                    <tr>
                      <th className="ps-4 py-3">
                        <span className="text-muted text-uppercase small fw-semibold">Software</span>
                      </th>
                      <th className="py-3">
                        <span className="text-muted text-uppercase small fw-semibold">Vendor</span>
                      </th>
                      <th className="py-3">
                        <span className="text-muted text-uppercase small fw-semibold">Usage</span>
                      </th>
                      <th className="py-3">
                        <span className="text-muted text-uppercase small fw-semibold">Status</span>
                      </th>
                      <th className="py-3">
                        <span className="text-muted text-uppercase small fw-semibold">Expiry Date</span>
                      </th>
                      <th className="pe-4 py-3">
                        <span className="text-muted text-uppercase small fw-semibold">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {expiringLicenses.length > 0 ? (
                      expiringLicenses.map((license) => {
                        const expiryInfo = getExpiryInfo(license.validTo);
                        const usageStatus = getUsageStatus(license.usageCount, license.maxUsage);
                        
                        return (
                          <tr 
                            key={license.licenseKey} 
                            className="table-row-hover"
                            onClick={() => navigate(`/licenses/edit/${license.licenseKey}`)}
                          >
                            <td className="ps-4 py-3">
                              <div className="d-flex align-items-center">
                                <div className="software-icon me-3">
                                  <i className="fas fa-box-open"></i>
                                </div>
                                <div>
                                  <div className="fw-semibold text-dark">{license.softwareName}</div>
                                  <small className="text-muted">{license.licenseKey}</small>
                                </div>
                              </div>
                            </td>
                            <td className="py-3">
                              <span className="text-dark">{license.vendorName || 'N/A'}</span>
                            </td>
                            <td className="py-3">
                              <div className="usage-progress">
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                  <small className="fw-semibold">{license.usageCount} / {license.maxUsage || '∞'}</small>
                                  {license.maxUsage && (
                                    <small className="text-muted">
                                      {Math.round((license.usageCount / license.maxUsage) * 100)}%
                                    </small>
                                  )}
                                </div>
                                {license.maxUsage && (
                                  <div className="progress" style={{ height: '4px' }}>
                                    <div 
                                      className={`progress-bar bg-${usageStatus}`}
                                      style={{ width: `${(license.usageCount / license.maxUsage) * 100}%` }}
                                    ></div>
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="py-3">
                              <span className={`badge ${expiryInfo.badgeClass} bg-opacity-10 text-${expiryInfo.isExpired ? 'danger' : expiryInfo.days <= 7 ? 'danger' : expiryInfo.days <= 30 ? 'warning' : 'success'} px-3 py-2`}>
                                {expiryInfo.isExpired ? 'Expired' : expiryInfo.days <= 7 ? 'Critical' : expiryInfo.days <= 30 ? 'Warning' : 'Active'}
                              </span>
                            </td>
                            <td className="py-3">
                              <div>
                                <div className={`fw-semibold ${expiryInfo.colorClass}`}>
                                  {expiryInfo.text}
                                </div>
                                {!expiryInfo.isExpired && expiryInfo.days !== null && (
                                  <small className="text-muted">
                                    {expiryInfo.days} {expiryInfo.days === 1 ? 'day' : 'days'} remaining
                                  </small>
                                )}
                                {expiryInfo.isExpired && (
                                  <small className="text-danger">
                                    Expired {Math.abs(expiryInfo.days)} {Math.abs(expiryInfo.days) === 1 ? 'day' : 'days'} ago
                                  </small>
                                )}
                              </div>
                            </td>
                            <td className="pe-4 py-3">
                              <button 
                                className="btn btn-sm btn-outline-primary"
                                onClick={(e) => { 
                                  e.stopPropagation(); 
                                  navigate(`/licenses/edit/${license.licenseKey}`); 
                                }}
                              >
                                <i className="fas fa-edit me-1"></i>
                                Renew
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-5">
                          <div className="empty-state">
                            <i className="fas fa-check-circle fa-3x text-success mb-3"></i>
                            <h5 className="text-dark mb-2">All Clear!</h5>
                            <p className="text-muted mb-0">No licenses are expiring in the next 90 days.</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-container {
          background: #f8f9fa;
          min-height: 100vh;
        }

        .dashboard-header {
          border-bottom: 2px solid #e9ecef;
        }

        /* Stat Cards */
        .stat-card {
          transition: all 0.3s ease;
          cursor: pointer;
          overflow: hidden;
        }

        .stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.12) !important;
        }

        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        .stat-icon-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .stat-icon-success {
          background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
          color: white;
        }

        .stat-icon-warning {
          background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
          color: white;
        }

        .stat-icon-danger {
          background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
          color: white;
        }

        .stat-content h2 {
          font-size: 2rem;
          color: #2c3e50;
        }

        .stat-footer {
          padding: 0.75rem 1.5rem;
          border-top: 1px solid rgba(0,0,0,0.05);
          transition: all 0.3s ease;
        }

        .stat-card:hover .stat-footer {
          padding-left: 2rem;
        }

        /* Modern Table */
        .modern-table thead {
          background: #f8f9fa;
        }

        .modern-table tbody tr {
          cursor: pointer;
          transition: all 0.2s ease;
          border-bottom: 1px solid #f0f0f0;
        }

        .modern-table tbody tr:hover {
          background: #f8f9fc;
          transform: scale(1.001);
        }

        .software-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .usage-progress {
          min-width: 120px;
        }

        .empty-state i {
          opacity: 0.5;
        }

        /* Loading Skeleton */
        .skeleton {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: loading 1.5s infinite;
          border-radius: 4px;
        }

        .skeleton-title {
          height: 32px;
          width: 250px;
        }

        .skeleton-button {
          height: 38px;
          width: 120px;
        }

        .skeleton-icon {
          height: 56px;
          width: 56px;
          border-radius: 12px;
        }

        .skeleton-text {
          height: 14px;
          width: 80%;
        }

        .skeleton-number {
          height: 32px;
          width: 60%;
        }

        @keyframes loading {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .stat-content h2 {
            font-size: 1.5rem;
          }

          .stat-icon {
            width: 48px;
            height: 48px;
            font-size: 1.25rem;
          }

          .dashboard-header {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 1rem;
          }
        }

        /* Card shadows */
        .shadow-sm {
          box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important;
        }

        .shadow-hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.08) !important;
        }

        /* Badge enhancements */
        .badge {
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        /* Button enhancements */
        .btn {
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #5568d3 0%, #65408b 100%);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .btn-outline-primary:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: transparent;
        }
      `}</style>
    </main>
  );
}