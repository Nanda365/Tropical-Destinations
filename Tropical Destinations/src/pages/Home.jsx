import React, { Suspense, lazy } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AdventureSection from '../components/AdventureSection';
import LoadingSpinner from '../components/LoadingSpinner';

const DestinationGrid = lazy(() => import('../components/DestinationGrid'));
const DiscountSection = lazy(() => import('../components/DiscountSection'));
const BookingForm = lazy(() => import('../components/BookingForm'));
const Footer = lazy(() => import('../components/Footer'));

const Home = () => {
  return (
    <div className="min-h-screen bg-background smooth-scroll">
      <Navbar />
      
      <main>
        <Hero />
        
        <AdventureSection />

        <Suspense fallback={<LoadingSpinner />}>
          <DestinationGrid />
        </Suspense>

        <Suspense fallback={<div className="h-40" />}>
          <DiscountSection />
        </Suspense>

        <Suspense fallback={<div className="h-40" />}>
          <BookingForm />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-20" />}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Home;
