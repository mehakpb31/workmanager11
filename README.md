# Work Order Manager

A premium, easy-to-use job management software for your company.

## Features
- **Smart Work Order IDs**: Automatically generates IDs like `Pa2411` (Year Code + Date).
- **Comprehensive Job Details**: Track Invoice #, Amount Charged, Labor Paid, Time Taken, and more.
- **Status Tracking**: Mark jobs as Scheduled, Completed Today, or Pending.
- **Premium Dark UI**: Modern, glassmorphism design for a professional look.
- **Local Storage**: Data is saved automatically in your browser.

## How to Run

### Prerequisites
- You need to have [Node.js](https://nodejs.org/) installed on your computer.

### Steps
1.  **Unzip the file**: Extract the contents of the zip file to a folder.
2.  **Open Terminal**: Open your command prompt or terminal and navigate to the folder.
3.  **Install Dependencies**: Run the following command:
    ```bash
    npm install
    ```
4.  **Start the App**: Run:
    ```bash
    npm run dev
    ```
5.  **Open in Browser**: Click the link shown in the terminal (usually `http://localhost:5173`) to open the app.

## Usage
- **Create Order**: Fill in the customer details and job info. The ID is auto-generated but editable.
- **View Orders**: Scroll down to see the list of all work orders.
- **Status**: Use the status dropdown to track job progress. Completed jobs will have a green indicator.

## Technologies Used
- React
- Vite
- CSS (Premium Dark Theme)
