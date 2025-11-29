import React, { useEffect, useState } from 'react';

export default function UserOrders({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [session, setSession] = useState(null);

  useEffect(() => {
    const sess = JSON.parse(localStorage.getItem('coffee_session'));
    setSession(sess);
    const allOrders = JSON.parse(localStorage.getItem('coffee_orders') || '[]');
    const userOrders = allOrders.filter(o => o.userEmail === sess.email);
    setOrders(userOrders);
  }, []);

  return (
    <div>
      <h3 className="mb-4">My Orders</h3>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>#</th>
              <th>Item</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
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
