import React, { useState } from 'react';

// Main App component that serves as the Landing Page for Pluto Cabs
const App = () => {
  // --- State for the Booking Form ---
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  // --- Utility: Alert Suppression (used instead of window.alert) ---
  const customAlert = (message) => {
    // In a real application, this would display a modal or toast notification.
    const alertBox = document.getElementById('custom-alert');
    const alertText = document.getElementById('custom-alert-text');

    if (alertBox && alertText) {
      alertText.textContent = message;
      alertBox.classList.remove('opacity-0', 'pointer-events-none');
      alertBox.classList.add('opacity-100');

      setTimeout(() => {
        alertBox.classList.remove('opacity-100');
        alertBox.classList.add('opacity-0', 'pointer-events-none');
      }, 3000);
    } else {
      console.log(`ALERT: ${message}`);
    }
  };

  // Placeholder function for handling the ride booking action
  const handleFindRide = (e) => {
    e.preventDefault();
    if (pickup && dropoff) {
      customAlert(`Finding a cab from ${pickup} to ${dropoff}!`);
      // In a real app, this would route to a booking details page or trigger an API call.
      setPickup('');
      setDropoff('');
    } else {
      customAlert('Please enter both pickup and dropoff locations.');
    }
  };

  // --- Header Component ---
  const Header = () => (
    <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <svg className="w-8 h-8 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 17a4 4 0 014-4h10a4 4 0 014 4m-4 0v-6a4 4 0 00-4-4H7a4 4 0 00-4 4v6m14 0H7"></path>
          </svg>
          <span className="text-3xl font-extrabold tracking-tight">Pluto Cabs</span>
        </div>
        <nav className="hidden md:flex space-x-6 text-sm font-medium">
          <a href="#booking" className="hover:text-yellow-300 transition duration-150">Book Ride</a>
          <a href="#how-it-works" className="hover:text-yellow-300 transition duration-150">How It Works</a>
          <a href="#about" className="hover:text-yellow-300 transition duration-150">About Us</a>
          <button className="px-3 py-1 bg-yellow-400 text-blue-900 rounded-lg shadow-md hover:bg-yellow-300 transition duration-150">
            Login / Signup
          </button>
        </nav>
      </div>
    </header>
  );

  // --- Booking Section Component ---
  const BookingForm = () => (
    <div
      className="w-full md:w-3/4 lg:w-1/2 p-8 bg-white rounded-xl shadow-2xl space-y-6 transform transition duration-500 hover:shadow-3xl"
      id="booking"
    >
      <h2 className="text-3xl font-extrabold text-gray-900 text-center">
        Find Your Pluto Ride Instantly
      </h2>
      <form onSubmit={handleFindRide} className="space-y-4">
        {/* Pickup Input */}
        <div className="relative">
          <label htmlFor="pickup" className="sr-only">Pickup Location</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </div>
          <input
            type="text"
            id="pickup"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Enter Pickup Location"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-150 text-lg"
            required
          />
        </div>

        {/* Dropoff Input */}
        <div className="relative">
          <label htmlFor="dropoff" className="sr-only">Dropoff Location</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </div>
          <input
            type="text"
            id="dropoff"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            placeholder="Enter Destination"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-150 text-lg"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-yellow-500 text-blue-900 font-bold rounded-lg shadow-lg hover:bg-yellow-400 transition duration-150 text-xl"
        >
          Find Cab Now
        </button>
      </form>

      <p className="text-center text-sm text-gray-500">
        Trusted by 5,000+ commuters daily. Affordable, secure, and fast.
      </p>
    </div>
  );

  // --- Feature Section Component ---
  const Features = () => (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-12">
          Why Choose Pluto Cabs?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1: Speed */}
          <div className="p-6 bg-white rounded-xl shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4 text-blue-600">
              <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">Lightning Speed</h3>
            <p className="text-gray-600">Our intelligent algorithm matches you with the nearest cab in under 60 seconds.</p>
          </div>

          {/* Feature 2: Safety */}
          <div className="p-6 bg-white rounded-xl shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4 text-blue-600">
              <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 4.04A11.955 11.955 0 005.432 19.349 11.905 11.905 0 0112 21.05v-2.786a8.216 8.216 0 005.182-3.864 12.001 12.001 0 00-2.564-9.388"></path></svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">Secure Rides</h3>
            <p className="text-gray-600">Live tracking, verified drivers, and 24/7 emergency support for peace of mind.</p>
          </div>

          {/* Feature 3: Pricing */}
          <div className="p-6 bg-white rounded-xl shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4 text-blue-600">
              <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-2.485 0-4.5 2.015-4.5 4.5S9.515 17 12 17s4.5-2.015 4.5-4.5S14.485 8 12 8zM5 12h-2m18 0h-2M12 5V3m0 18v-2M18.364 5.636l-1.59 1.59M6.414 17.586l-1.59 1.59M5.636 5.636l1.59 1.59M17.586 6.414l1.59-1.59"></path></svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">Fair Pricing</h3>
            <p className="text-gray-600">The most competitive rates in the city, with clear upfront pricing and no surge surprises.</p>
          </div>
        </div>
      </div>
    </section>
  );

  // --- Footer Component ---
  const Footer = () => (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left border-b border-gray-700 pb-4 mb-4">
          <div className="text-xl font-bold mb-2 md:mb-0">Pluto Cabs</div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-blue-400 text-sm">Careers</a>
            <a href="#" className="hover:text-blue-400 text-sm">Press</a>
            <a href="#" className="hover:text-blue-400 text-sm">Support</a>
            <a href="#" className="hover:text-blue-400 text-sm">Privacy</a>
          </div>
        </div>
        <p className="text-sm text-gray-400 text-center">
          &copy; {new Date().getFullYear()} Pluto Cabs. All rights reserved. Built for the modern commuter.
        </p>
      </div>
    </footer>
  );


  // --- Main Application Return ---
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[500px] bg-gradient-to-r from-blue-700 to-blue-500 flex items-center justify-center p-4">

          {/* Background Visual Element */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'#ffffff\' fill-opacity=\'0.4\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M9 10L6 7l3-3v3h3v3h-3zM28 29L25 26l3-3v3h3v3h-3zM37 38L34 35l3-3v3h3v3h-3zM37 20L34 17l3-3v3h3v3h-3zM9 29L6 26l3-3v3h3v3h-3z\'/%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: '30px 30px'
          }}></div>

          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between z-10 w-full">
            {/* Left Content Area */}
            <div className="text-white text-center lg:text-left mb-10 lg:mb-0 lg:w-1/2 p-4">
              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight shadow-text">
                Your <span className="text-yellow-400">Next Ride</span> is Closer Than You Think.
              </h1>
              <p className="mt-4 text-xl font-light opacity-90 max-w-lg mx-auto lg:mx-0">
                Tap, Book, and Go. Experience fast, reliable, and affordable cab sharing with Pluto Cabs.
              </p>
              <div className="mt-8 flex justify-center lg:justify-start space-x-4">
                <button className="px-6 py-3 bg-yellow-400 text-blue-900 font-bold rounded-lg shadow-xl hover:bg-yellow-300 transition duration-300 text-lg">
                  Get Started
                </button>
                <a href="#how-it-works" className="px-6 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-blue-700 transition duration-300 text-lg">
                  Learn More
                </a>
              </div>
            </div>

            {/* Right Booking Form Area */}
            <div className="lg:w-1/2 flex justify-center lg:justify-end p-4">
              <BookingForm />
            </div>
          </div>
        </section>

        {/* Features/How It Works Section */}
        <Features />

        {/* CTA Banner */}
        <section className="bg-yellow-500 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-blue-900">
              Ready to Save Time and Money?
            </h2>
            <p className="mt-3 text-lg text-blue-800">
              Download the Pluto Cabs app today and join the smart commuting community.
            </p>
            <button className="mt-6 px-8 py-3 bg-blue-700 text-white font-bold rounded-lg shadow-2xl hover:bg-blue-600 transition duration-300 text-xl">
              Download Now
            </button>
          </div>
        </section>
      </main>

      <Footer />

      {/* Custom Alert Box for non-modal messages */}
      <div
        id="custom-alert"
        className="fixed bottom-5 right-5 p-4 bg-green-500 text-white rounded-lg shadow-lg opacity-0 transition-opacity duration-300 pointer-events-none z-50"
      >
        <span id="custom-alert-text"></span>
      </div>
    </div>
  );
};

export default App;
