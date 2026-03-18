import React from 'react';
import '../styles/LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero section */}
      <header className="card">
        <h1>App Name</h1>
        <p>Tagline</p>
        <button>Sign Up as Tailor</button>
        <button>Login</button>
      </header>

      {/* About section */}
      <section className="card">
        <h2>About the App</h2>
        <p>What the app does, why it exists</p>
      </section>

      {/* Vision & Mission section */}
      <section className="card">
        <h2>Vision & Mission</h2>
        <p>Vision and mission statements</p>
      </section>

      {/* Features preview cards */}
      <section className="card">
        <h2>Features</h2>
        <div>Customer Management</div>
        <div>Measurements</div>
        <div>Order Tracking</div>
        <div>Digital Invoices</div>
      </section>
    </div>
  );
};

export default LandingPage;