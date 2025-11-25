import React, { useState } from 'react';
import { generateWorkOrderId } from '../utils';
import { addOrder, getOrders } from '../storage';
import { syncOrderToSheet } from '../services/googleSheetsService';

const WorkOrderForm = ({ onOrderAdded, editingOrder, onUpdateOrder, onCancelEdit }) => {
    const [workOrderId, setWorkOrderId] = useState(() => {
        if (editingOrder) return editingOrder.id;
        const orders = getOrders();
        return generateWorkOrderId(orders);
    });

    const [formData, setFormData] = useState(() => {
        if (editingOrder) {
            return {
                customerName: editingOrder.customerName || '',
                city: editingOrder.city || '',
                address: editingOrder.address || '',
                invoiceNumber: editingOrder.invoiceNumber || '',
                amountCharged: editingOrder.amountCharged || '',
                laborPaid: editingOrder.laborPaid || '',
                timeTaken: editingOrder.timeTaken || '',
                serviceProvided: editingOrder.serviceProvided || '',
                expenses: editingOrder.expenses || '',
                status: editingOrder.status || 'Scheduled'
            };
        }
        return {
            customerName: '',
            city: '',
            address: '',
            invoiceNumber: '',
            amountCharged: '',
            laborPaid: '',
            timeTaken: '',
            serviceProvided: '',
            expenses: '',
            status: 'Scheduled'
        };
    });

    const updateNextId = () => {
        const orders = getOrders();
        const id = generateWorkOrderId(orders);
        setWorkOrderId(id);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const orderData = {
            id: workOrderId,
            date: editingOrder ? editingOrder.date : new Date().toISOString(),
            ...formData
        };

        if (editingOrder) {
            onUpdateOrder(orderData);
            // Optional: Sync updates too if desired, but usually sync is for new entries
            syncOrderToSheet(orderData);
        } else {
            addOrder(orderData);
            onOrderAdded();

            // Sync to Google Sheets
            syncOrderToSheet(orderData);

            // Reset form and update ID only if adding new
            setFormData({
                customerName: '',
                city: '',
                address: '',
                invoiceNumber: '',
                amountCharged: '',
                laborPaid: '',
                timeTaken: '',
                serviceProvided: '',
                expenses: '',
                status: 'Scheduled'
            });
            updateNextId();
        }
    };

    return (
        <div className="card animate-fade-in">
            <h2>{editingOrder ? 'Edit Work Order' : 'New Work Order'}</h2>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="workOrderId">Work Order ID</label>
                    <input
                        type="text"
                        id="workOrderId"
                        value={workOrderId}
                        onChange={(e) => setWorkOrderId(e.target.value)}
                        required
                        className="input-highlight"
                        disabled={!!editingOrder} // Disable ID editing when updating
                    />
                </div>

                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                        <label htmlFor="customerName">Customer Name</label>
                        <input
                            type="text"
                            id="customerName"
                            name="customerName"
                            value={formData.customerName}
                            onChange={handleChange}
                            required
                            placeholder="Enter customer name"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="city">City</label>
                        <input
                            type="text"
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="Enter city"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="address">Address</label>
                    <textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter full address"
                        rows="2"
                        style={{ resize: 'none' }}
                    />
                </div>

                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                        <label htmlFor="serviceProvided">Service</label>
                        <input
                            type="text"
                            id="serviceProvided"
                            name="serviceProvided"
                            value={formData.serviceProvided}
                            onChange={handleChange}
                            placeholder="Installation"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="timeTaken">Time</label>
                        <input
                            type="text"
                            id="timeTaken"
                            name="timeTaken"
                            value={formData.timeTaken}
                            onChange={handleChange}
                            placeholder="2 hours"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="status">Status</label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Scheduled">Scheduled</option>
                            <option value="Completed">Completed</option>
                            <option value="Pending">Pending</option>
                        </select>
                    </div>
                </div>

                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                        <label htmlFor="invoiceNumber">Invoice #</label>
                        <input
                            type="text"
                            id="invoiceNumber"
                            name="invoiceNumber"
                            value={formData.invoiceNumber}
                            onChange={handleChange}
                            placeholder="#"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="amountCharged">Charged</label>
                        <input
                            type="number"
                            id="amountCharged"
                            name="amountCharged"
                            value={formData.amountCharged}
                            onChange={handleChange}
                            placeholder="0.00"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="laborPaid">Labor</label>
                        <input
                            type="number"
                            id="laborPaid"
                            name="laborPaid"
                            value={formData.laborPaid}
                            onChange={handleChange}
                            placeholder="0.00"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="expenses">Exp</label>
                        <input
                            type="number"
                            id="expenses"
                            name="expenses"
                            value={formData.expenses}
                            onChange={handleChange}
                            placeholder="0.00"
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button type="submit" className="btn-primary">
                        {editingOrder ? 'Update Work Order' : 'Create Work Order'}
                    </button>
                    {editingOrder && (
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={onCancelEdit}
                            style={{ marginTop: '1rem' }}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default WorkOrderForm;
