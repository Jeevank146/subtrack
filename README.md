# SubTrack - Subscription Management Platform 🚀

**SubTrack** is a modern, full-stack Progressive Web App (PWA) designed to help users track their recurring subscriptions, visualize monthly expenses, and manage their budget effectively. Built with a mobile-first approach, it offers a seamless experience across desktop, iOS, and Android devices.

![SubTrack Screenshot](https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?q=80&w=2070&auto=format&fit=crop) 
*(Note: Replace with your actual app screenshot)*

## 🌟 Key Features

*   **📊 Smart Dashboard**: Visual breakdown of total monthly/yearly costs and active subscriptions.
*   **🔔 Subscription Management**: Easy-to-use interface to add, edit, and remove subscriptions.
*   **💸 Daily Expenses Tracking**: Log variable costs (Coffee, Food, Travel) alongside fixed subscriptions.
*   **🌍 Multi-Currency Support**: Track expenses in USD, EUR, GBP, INR, and more.
*   **📱 Progressive Web App (PWA)**: Installable on iOS/Android home screens for a native app experience.
*   **🔒 Secure Authentication**: Powered by Supabase Auth (Row Level Security ensures data privacy).
*   **🎨 Glassmorphism UI**: A sleek, dark-mode aesthetic with interactive hover effects and smooth animations.

## 🛠️ Tech Stack

**Frontend:**
*   **React.js** (Vite) - Component-based UI architecture.
*   **TailwindCSS** - Utility-first styling with custom glassmorphism effects.
*   **Recharts** - Data visualization for expense analytics.

**Backend & Infrastructure:**
*   **Supabase** - PostgreSQL database, Authentication, and Real-time subscriptions.
*   **Vercel** - CI/CD deployment and hosting.

**Mobile:**
*   **PWA** - Service Workers & Manifest for installability.
*   **Capacitor** - Cross-platform native runtime for Android/iOS.

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/Jeevank146/subtrack.git
    ```
2.  Install dependencies:
    ```bash
    cd subtrack
    npm install
    ```
3.  Set up Environment Variables:
    Create a `.env` file and add your Supabase credentials:
    ```env
    VITE_SUPABASE_URL=your_project_url
    VITE_SUPABASE_ANON_KEY=your_anon_key
    ```
4.  Run the development server:
    ```bash
    npm run dev
    ```

## 📱 Mobile Build (Android)

1.  Build the web assets:
    ```bash
    npm run build
    ```
2.  Sync with Capacitor:
    ```bash
    npx cap sync
    ```
3.  Open in Android Studio:
    ```bash
    npx cap open android
    ```

## 📄 License
This project is licensed under the MIT License.
