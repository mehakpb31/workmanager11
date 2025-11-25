import React from 'react';
import { X, Printer, MapPin, Calendar, User, DollarSign, FileText, Clock } from 'lucide-react';

const WorkOrderDetailModal = ({ isOpen, onClose, order }) => {
    if (!isOpen || !order) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(4px)',
            padding: '1rem'
        }} className="modal-overlay">
            <div className="card animate-fade-in modal-content" style={{
                width: '100%',
                maxWidth: '700px',
                maxHeight: '90vh',
                overflowY: 'auto',
                position: 'relative',
                padding: '0'
            }}>
                {/* Header */}
                <div style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: 'var(--bg-primary)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 10
                }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-primary)' }}>
                            Work Order <span style={{ color: 'var(--accent-primary)' }}>#{order.id}</span>
                        </h2>
                        <span className={`wo-status status-badge-${order.status?.toLowerCase() || 'scheduled'}`} style={{ marginTop: '0.5rem', display: 'inline-block' }}>
                            {order.status || 'Scheduled'}
                        </span>
                    </div>
                    <button onClick={onClose} className="icon-btn" title="Close">
                        <X size={24} />
                    </button>
                </div>

                {/* Body */}
                <div style={{ padding: '2rem' }}>

                    {/* Customer Section */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{
                            fontSize: '0.9rem',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            color: 'var(--text-secondary)',
                            marginBottom: '1rem',
                            borderBottom: '2px solid var(--accent-light)',
                            paddingBottom: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <User size={16} /> Customer Details
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Name</label>
                                <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{order.customerName}</div>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Date</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Calendar size={16} className="text-secondary" />
                                    {new Date(order.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </div>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Location</label>
                                <div style={{ display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                                    <MapPin size={18} className="text-secondary" style={{ marginTop: '2px' }} />
                                    <div>
                                        <div>{order.address}</div>
                                        <div style={{ color: 'var(--text-secondary)' }}>{order.city}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Service Section */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{
                            fontSize: '0.9rem',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            color: 'var(--text-secondary)',
                            marginBottom: '1rem',
                            borderBottom: '2px solid var(--accent-light)',
                            paddingBottom: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <FileText size={16} /> Service Information
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Service Provided</label>
                                <div style={{ fontSize: '1.1rem' }}>{order.serviceProvided || 'N/A'}</div>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Time Taken</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Clock size={16} className="text-secondary" />
                                    {order.timeTaken || 'N/A'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Financials Section */}
                    <div>
                        <h3 style={{
                            fontSize: '0.9rem',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            color: 'var(--text-secondary)',
                            marginBottom: '1rem',
                            borderBottom: '2px solid var(--accent-light)',
                            paddingBottom: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <DollarSign size={16} /> Financials
                        </h3>
                        <div style={{
                            backgroundColor: 'var(--bg-primary)',
                            borderRadius: '8px',
                            padding: '1.5rem',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                            gap: '1.5rem'
                        }}>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Invoice #</label>
                                <div style={{ fontWeight: '600' }}>{order.invoiceNumber || '-'}</div>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Amount Charged</label>
                                <div style={{ fontSize: '1.2rem', color: 'var(--success)', fontWeight: '600' }}>
                                    ${order.amountCharged || '0.00'}
                                </div>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Labor Paid</label>
                                <div style={{ color: 'var(--text-primary)' }}>${order.laborPaid || '0.00'}</div>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Expenses</label>
                                <div style={{ color: 'var(--text-primary)' }}>${order.expenses || '0.00'}</div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div style={{
                    padding: '1.5rem',
                    borderTop: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '1rem',
                    backgroundColor: 'var(--bg-primary)',
                    position: 'sticky',
                    bottom: 0
                }}>
                    <button onClick={handlePrint} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Printer size={18} /> Print
                    </button>
                    <button onClick={onClose} className="btn-primary">
                        Close
                    </button>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    .modal-content, .modal-content * {
                        visibility: visible;
                    }
                    .modal-content {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        max-width: 100%;
                        box-shadow: none;
                        border: none;
                    }
                    .modal-overlay {
                        background: white;
                        position: absolute;
                    }
                    .icon-btn, button {
                        display: none !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default WorkOrderDetailModal;
