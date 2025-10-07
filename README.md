📰 NewsMag - A React News Application

**Project Preview :**
https://github.com/user-attachments/assets/0e7466cc-276a-4645-8fb0-475b5d0c2bf0
A sleek, responsive news dashboard built with React and Bootstrap, utilizing the News API to fetch and display live, categorized headlines from the US.

✨ Features
Live Headlines: Fetches up-to-the-minute top headlines using the News API.

Category Filtering: Easily switch between different news categories (Technology, Business, Health, Science, Sports, Entertainment) via the navigation bar.

Responsive Design: Built with React and Bootstrap for a mobile-friendly layout.

Secure API Handling: API key is securely managed using Vite's environment variables (.env).

Clean UI: Utilizes modern card components to display news articles with a title, snippet, and image.

🛠️ Tech Stack
Frontend: React (Vite)

Styling: Bootstrap 5

API: News API (External Data Source)

Deployment/Hosting: vercel

🚀 Getting Started
Follow these steps to get a copy of the project up and running on your local machine.

Prerequisites
You need to have Node.js and npm (or Yarn/pnpm) installed.

Installation
Clone the Repository:

Bash

git clone [Your GitHub Repository Link Here]
cd sitenews
Install Dependencies:

Bash

npm install

Set Up Environment Variables:

This project requires a News API key.

Create a file named .env in the root directory of your project (where package.json is located).

Add your API key using the VITE_ prefix:

Code snippet

VITE_API_KEY=YOUR_ACTUAL_NEWS_API_KEY_GOES_HERE
⚠️ Note: Do not use 123456. Get your free key from the News API website.

Run the Application:

Start the development server:

Bash

npm run dev
The application should now be running at http://localhost:5173 (or similar port).

📂 Project Structure
The key components are located in the src/ directory:

sitenews/
├── src/
│   ├── Components/
│   │   ├── Navbar.jsx       # Navigation logic and category selection
│   │   ├── NewsBoard.jsx    # Core logic for API calls and state management
│   │   └── NewsItem.jsx     # Individual news article card component
│   ├── App.jsx            # Main component holding state for category
│   ├── App.css            # Custom CSS for styling (card image fix, etc.)
│   └── main.jsx           # Entry file
├── .env                 # API Key (SECURELY HIDDEN)
└── ...
🔗 Live Demo can be possible only on local host because the api did not work after deployement.


GitHub:https://github.com/ReetBashak/sitenews
