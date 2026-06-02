# Tropical Destinations Dashboard

A modern, production-ready ReactJS application to explore and book tropical destinations. This project features a responsive design, dynamic search, lazy loading, and an integrated booking system.

## 🚀 Live Demo
*(Placeholder for live link)*

## ✨ Features
- **Dynamic Destination Gallery:** Fetches real-time data from a tropical destinations API.
- **Instant Search:** Debounced search functionality (300ms) to filter destinations by name.
- **Responsive Navigation:** Smooth-scrolling navbar with mobile-friendly hamburger menu and slide drawer.
- **Client-side Pagination:** "Load More" system to optimize initial page load.
- **Promotions Section:** Showcases current discounts and special offers for students and groups.
- **Booking System:** Fully validated booking form with success notifications and mock submission.
- **Performance Optimized:** Utilizes `React.memo`, `useMemo`, `useCallback`, and Lazy Loading for a smooth user experience.
- **Modern UI:** Built with Tailwind CSS, featuring gradients, smooth hover effects, and card animations.

## 🛠️ Tech Stack
- **ReactJS:** Frontend library
- **Vite:** Next-generation frontend tooling
- **Tailwind CSS:** Utility-first CSS framework
- **Axios:** Promise-based HTTP client for API requests
- **React Router DOM:** Declarative routing for React
- **Lucide React:** Beautifully simple open-source icons
- **JavaScript (ES6+):** Modern functional components and hooks

## 📁 Folder Structure
```text
src/
├── api/
│   └── destinationApi.js        # API service layer
├── components/
│   ├── Navbar.jsx               # Responsive navigation
│   ├── Hero.jsx                 # Impactful landing section
│   ├── SearchBar.jsx            # Dynamic search input
│   ├── DestinationCard.jsx      # Individual item display
│   ├── DestinationGrid.jsx      # Main data management & layout
│   ├── Promotions.jsx           # Special offers section
│   ├── BookingForm.jsx          # Validation-heavy booking form
│   ├── Testimonials.jsx         # User reviews section
│   ├── Footer.jsx               # Multi-column footer
│   ├── LoadingSpinner.jsx       # Global loading state
│   └── ErrorState.jsx           # API failure handling
├── hooks/
│   └── useDebounce.js           # Custom hook for search optimization
├── pages/
│   └── Home.jsx                 # Main page assembly (Lazy Loaded)
├── App.jsx                      # App routing
├── main.jsx                     # Entry point
└── index.css                    # Tailwind & global styles
```

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd tropical-destinations
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🌐 API Information
Destinations are fetched from the following endpoint:
`https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/19e5009c-c751-4324-a3fe-3a29d46587f2_destinationData.json`

## 🔮 Future Improvements
- **Backend Integration:** Replace mock booking submission with a real Node.js/Express backend.
- **User Authentication:** Add login/signup for personalized itineraries and booking history.
- **Wishlist Feature:** Allow users to save their favorite destinations.
- **Interactive Maps:** Integrate Google Maps API to show destination locations visually.

---
Developed with ❤️ by Gemini CLI
