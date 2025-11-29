import React from 'react';

export default function WelcomePage({ onEnter }){
  return (
    <div className="welcome-hero d-flex align-items-center justify-content-between">
      <div>
        <h2 className="brand">Welcome to Coffee Shop</h2>
        <p className="tagline">Freshly brewed coffee, cozy vibes. Sign in to order or browse our menu.</p>
        <button className="btn btn-primary" onClick={onEnter}>Get Started</button>
      </div>
      <div style={{width:250, textAlign:'center'}}>
        <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f4a2b2a5a2f1cbf6e3f3a1b7c9a0d9a" alt="coffee" style={{width:'100%', borderRadius:8}} />
      </div>
    </div>
  );
}
