import React from 'react';

export default function UserHome({ onGoShop }){
  const sess = JSON.parse(localStorage.getItem('coffee_session') || 'null');
  return (
    <div className="card p-4">
      <h3>Welcome, {sess ? sess.email : 'Guest'}</h3>
      <p>Welcome to your home page. Browse our menu and place orders.</p>
      <div>
        <button className="btn btn-primary me-2" onClick={onGoShop}>Go to Shop</button>
        <button className="btn btn-outline-secondary">View Orders</button>
      </div>
    </div>
  );
}
