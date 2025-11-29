import React from 'react';

export default function AdminHome({ onManage }){
  return (
    <div className="card p-4">
      <h3>Admin Home</h3>
      <p>Welcome, admin. Use the controls below.</p>
      <div>
        <button className="btn btn-primary me-2" onClick={onManage}>Manage Products</button>
        <button className="btn btn-outline-secondary">View Orders (coming soon)</button>
      </div>
    </div>
  );
}
