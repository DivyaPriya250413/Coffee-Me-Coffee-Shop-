import React, {useState} from 'react';

export default function Payment({ item, onConfirm, onCancel }){
  const [method, setMethod] = useState('cod');
  const [note, setNote] = useState('');

  if (!item) return <div className="alert alert-warning">No item selected. Go back to shop.</div>;

  const confirm = ()=>{
    const sess = JSON.parse(localStorage.getItem('coffee_session') || 'null');
    const orders = JSON.parse(localStorage.getItem('coffee_orders') || '[]');
    const order = {
      id: Date.now().toString(),
      itemId: item.id,
      itemName: item.name,
      price: item.price,
      method,
      note,
      user: sess ? sess.email : 'guest',
      createdAt: new Date().toISOString()
    };
    onConfirm(order);
  };

  return (
    <div className="card p-4">
      <h3>Payment</h3>
      <p><strong>{item.name}</strong> — ₹{item.price}</p>
      <div className="mb-2">
        <label className="form-label">Payment method</label>
        <select className="form-select" value={method} onChange={e=>setMethod(e.target.value)}>
          <option value="cod">Cash on Delivery (COD)</option>
        </select>
      </div>
      <div className="mb-2">
        <textarea className="form-control" placeholder="Order note (optional)" value={note} onChange={e=>setNote(e.target.value)}></textarea>
      </div>
      <div className="d-flex">
        <button className="btn btn-success me-2" onClick={confirm}>Confirm Order</button>
        <button className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
