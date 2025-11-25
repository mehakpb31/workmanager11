const SCRIPT_URL_KEY = 'google_sheets_script_url';

export const saveScriptUrl = (url) => {
    localStorage.setItem(SCRIPT_URL_KEY, url);
};

export const getScriptUrl = () => {
    return localStorage.getItem(SCRIPT_URL_KEY);
};

export const syncOrderToSheet = async (order) => {
    const scriptUrl = getScriptUrl();
    if (!scriptUrl) {
        console.warn('Google Sheets Script URL not configured.');
        return { success: false, message: 'Script URL not configured' };
    }

    try {
        // Google Apps Script Web Apps require 'no-cors' for simple POST requests from browser
        // However, 'no-cors' makes the response opaque. 
        // We'll use a standard fetch and expect the user to handle CORS in the script 
        // OR we use 'no-cors' and assume success if no network error.
        // Best practice for these simple integrations: use 'no-cors' and fire-and-forget, 
        // or use a proxy. For simplicity here, we'll try standard POST.

        // Note: The provided Google Apps Script must return JSON and handle CORS options.

        await fetch(scriptUrl, {
            method: 'POST',
            mode: 'no-cors', // This is crucial for direct browser -> GAS calls
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(order)
        });

        return { success: true };
    } catch (error) {
        console.error('Error syncing to Google Sheets:', error);
        return { success: false, message: error.message };
    }
};
