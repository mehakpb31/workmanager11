const STORAGE_KEY = 'work_orders_data';

export const getOrders = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error reading from localStorage', error);
        return [];
    }
};

export const saveOrders = (orders) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
        console.error('Error saving to localStorage', error);
    }
};

export const addOrder = (order) => {
    const orders = getOrders();
    const newOrders = [order, ...orders]; // Add new order to the beginning
    saveOrders(newOrders);
    return newOrders;
};

export const deleteOrder = (orderId) => {
    const orders = getOrders();
    const newOrders = orders.filter(order => order.id !== orderId);
    saveOrders(newOrders);
    return newOrders;
};

export const updateOrder = (updatedOrder) => {
    const orders = getOrders();
    const newOrders = orders.map(order => 
        order.id === updatedOrder.id ? updatedOrder : order
    );
    saveOrders(newOrders);
    return newOrders;
};
