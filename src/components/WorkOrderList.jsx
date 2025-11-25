import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';

const WorkOrderList = ({ orders, onDelete, onEdit, onView }) => {
    if (orders.length === 0) {
        return (
            <div className="card animate-fade-in" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                <p>No work orders found. Create one to get started.</p>
            </div>
        );
    }

    return (
        <div className="work-order-list animate-fade-in">
            {orders.map((order) => (
                <div key={order.id} className="work-order-card">
                    <div className="wo-header-row">
                        <div className="wo-main-info">
                            <h3 className="wo-customer-name">{order.customerName}</h3>
                            <div className="wo-id-row">
                                <span className="wo-id-label">Work Order:</span>
                                <span className="wo-id-value">{order.id}</span>
                            </div>
                        </div>
                        <div className="wo-actions">
                            <button
                                className="icon-btn"
                                title="View Details"
                                onClick={() => onView(order)}
                            >
                                <Eye size={18} />
                            </button>
                            <button
                                className="icon-btn"
                                title="Edit"
                                onClick={() => onEdit(order)}
                            >
                                <Pencil size={18} />
                            </button>
                            <button
                                className="icon-btn btn-delete"
                                title="Delete"
                                onClick={() => onDelete(order.id)}
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="wo-body">
                        <div className="wo-date-section">
                            <span className="wo-label">Job Date</span>
                            <span className="wo-date-value">
                                {new Date(order.date).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </span>
                        </div>

                        {/* Additional details can be shown here or in a modal/expanded view */}
                        <div className="wo-mini-details">
                            {order.city && <span className="wo-tag">{order.city}</span>}
                            {order.status && (
                                <span className={`wo-tag status-${order.status.toLowerCase()}`}>
                                    {order.status}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default WorkOrderList;
