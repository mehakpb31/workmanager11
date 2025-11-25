/**
 * Maps a year to a specific alphabet code
 * 2025 -> a, 2026 -> b, etc.
 * @param {number} year Full year (e.g., 2025)
 * @returns {string} The alphabet code
 */
const getYearCode = (year) => {
    const baseYear = 2025;
    const charCode = 97 + (year - baseYear); // 97 is 'a'
    // Handle cases before 2025 or far future if needed, for now simple mapping
    if (charCode < 97) return 'z'; // Fallback for pre-2025
    return String.fromCharCode(charCode);
};

/**
 * Formats the current date for the ID: (alphabet)ddmm
 * @returns {string} Date string in (alphabet)ddmm format
 */
export const getTodayDateCode = () => {
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const yearCode = getYearCode(year);

    return `${yearCode}${day}${month}`;
};

/**
 * Generates the next Work Order ID based on existing orders
 * Format: P(alphabet)ddmm[-sequence]
 * @param {Array} existingOrders - List of existing work order objects
 * @returns {string} The next work order ID
 */
export const generateWorkOrderId = (existingOrders) => {
    const dateCode = getTodayDateCode();
    const baseId = `P${dateCode}`;

    // Check if base ID exists
    const exactMatch = existingOrders.find(order => order.id === baseId);

    if (!exactMatch) {
        return baseId;
    }

    // If base ID exists, find the next sequence
    // Pattern: P(alphabet)ddmm-sequence
    const prefix = `${baseId}-`;
    const sequenceOrders = existingOrders.filter(order =>
        order.id && order.id.startsWith(prefix)
    );

    if (sequenceOrders.length === 0) {
        return `${baseId}-1`;
    }

    const maxSequence = sequenceOrders.reduce((max, order) => {
        const parts = order.id.split('-');
        const sequence = parseInt(parts[1], 10);
        return !isNaN(sequence) && sequence > max ? sequence : max;
    }, 0);

    return `${prefix}${maxSequence + 1}`;
};
