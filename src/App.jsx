import React, { useState } from 'react';
import WorkOrderForm from './components/WorkOrderForm';
import WorkOrderList from './components/WorkOrderList';
import SearchBar from './components/SearchBar';
import SettingsModal from './components/SettingsModal';
import WorkOrderDetailModal from './components/WorkOrderDetailModal';
import { getOrders, deleteOrder, updateOrder } from './storage';

function App() {
  const [orders, setOrders] = useState(() => getOrders());
  const [editingOrder, setEditingOrder] = useState(null);
  const [viewingOrder, setViewingOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [cityFilter, setCityFilter] = useState('All');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Extract unique cities from orders
  const cities = [...new Set(orders.map(order => order.city).filter(Boolean))].sort();

  const refreshOrders = () => {
    const loadedOrders = getOrders();
    setOrders(loadedOrders);
  };

  // Derive filtered orders directly from state (avoids extra render and lint errors)
  const filteredOrders = orders.filter(order => {
    let matches = true;

    // Search Filter
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      const searchFields = [
        order.customerName,
        order.id,
        order.city,
        order.address,
        order.serviceProvided,
        order.invoiceNumber,
        order.status,
        order.date,
        order.amountCharged,
        order.laborPaid,
        order.expenses
      ];

      matches = matches && searchFields.some(field =>
        field && field.toString().toLowerCase().includes(lowerTerm)
      );
    }

    // Status Filter
    if (statusFilter !== 'All') {
      matches = matches && order.status === statusFilter;
    }

    // City Filter
    if (cityFilter !== 'All') {
      matches = matches && order.city === cityFilter;
    }

    return matches;
  });

  const handleDeleteOrder = (orderId) => {
    if (window.confirm('Are you sure you want to delete this work order?')) {
      deleteOrder(orderId);
      refreshOrders();
    }
  };

  const handleEditOrder = (order) => {
    setEditingOrder(order);
    // Scroll to top to see the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewOrder = (order) => {
    setViewingOrder(order);
  };

  const handleUpdateOrder = (updatedOrder) => {
    updateOrder(updatedOrder);
    setEditingOrder(null);
    refreshOrders();
  };

  const handleCancelEdit = () => {
    setEditingOrder(null);
  };

  return (
    <div className="app-container">
      <h1>Work Order Manager</h1>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        cityFilter={cityFilter}
        onCityFilterChange={setCityFilter}
        cities={cities}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1fr' }}>
        <WorkOrderForm
          key={editingOrder ? editingOrder.id : 'new'}
          onOrderAdded={refreshOrders}
          editingOrder={editingOrder}
          onUpdateOrder={handleUpdateOrder}
          onCancelEdit={handleCancelEdit}
        />

        <div>
          <h2 style={{ marginBottom: '1rem' }}>Recent Work Orders ({filteredOrders.length})</h2>
          <WorkOrderList
            orders={filteredOrders}
            onDelete={handleDeleteOrder}
            onEdit={handleEditOrder}
            onView={handleViewOrder}
          />
        </div>
      </div>

      {isSettingsOpen && (
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {viewingOrder && (
        <WorkOrderDetailModal
          isOpen={!!viewingOrder}
          onClose={() => setViewingOrder(null)}
          order={viewingOrder}
        />
      )}
    </div>
  );
}

export default App;
