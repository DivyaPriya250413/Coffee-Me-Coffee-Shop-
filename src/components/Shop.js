import React, {useState, useEffect} from 'react';

export default function Shop({ onOrder }){
  const [coffees, setCoffees] = useState([]);
  const [q, setQ] = useState('');

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem('coffee_items') || 'null');
    if (stored) setCoffees(stored);
    else {
      const sample = [
        { id: '1', name: 'Espresso', description: 'Strong and black', price: 70, available:true, image:'' },
        { id: '2', name: 'Cappuccino', description: 'Milk and foam', price: 120, available:true, image:'' },
        { id: '3', name: 'Latte', description: 'Smooth & milky', price: 130, available:true, image:'' }
      ];
      localStorage.setItem('coffee_items', JSON.stringify(sample));
      setCoffees(sample);
    }
  }, []);

  const list = coffees.filter(c => c.available && c.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Menu</h2>
        <input className="form-control w-50" placeholder="Search coffees..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      <div className="row">
        {list.map(c => (
          <div className="col-md-4" key={c.id}><div className="card mb-3"><div className="card-body d-flex">
            <div style={{marginRight:12}}>
              {c.image ? <img src={c.image} alt={c.name} className="thumb" /> : <div className="thumb" style={{background:'#eee', display:'flex', alignItems:'center', justifyContent:'center'}}>No image</div>}
            </div>
            <div style={{flex:1}}>
              <h5 className="card-title">{c.name}</h5>
              <p className="card-text">{c.description}</p>
              <p className="card-text"><strong>₹{c.price}</strong></p>
              <button className="btn btn-sm btn-primary" onClick={()=>onOrder(c)}>Order</button>
            </div>
          </div></div></div>
        ))}
      </div>
    </div>
  );
}
