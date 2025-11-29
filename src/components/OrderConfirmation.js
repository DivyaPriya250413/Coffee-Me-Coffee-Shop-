import React from 'react';

export default function OrderConfirmation({ onBackHome }){
  return (
    <div className="card p-4 text-center">
      <h3>Order Confirmed</h3>
      <p>Your order has been placed successfully. Our team will contact you soon.</p>
      <button className="btn btn-primary" onClick={onBackHome}>Back to Home</button>
    </div>
  );
}
