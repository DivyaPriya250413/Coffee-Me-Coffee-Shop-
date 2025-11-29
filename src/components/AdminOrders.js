import React, { useEffect, useState } from 'react';

export default function AdminOrders({ onBack }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem('coffee_orders') || '[]');
    setOrders(allOrders);
  }, []);

  return (
    <div>
      <h3 className="mb-4">All Orders</h3>
      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>User Email</th>
              <th>Item</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{o.userEmail}</td>
                <td>{o.item.name}</td>
                <td>₹{o.item.price}</td>
                <td>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button className="btn btn-secondary" onClick={onBack}>Back</button>
    </div>
  );
}
