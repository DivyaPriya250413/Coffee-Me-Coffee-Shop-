import React, {useState, useEffect} from 'react';

// Admin CRUD with inline create/edit form and search.
export default function AdminDashboard(){
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:'', price:'', description:'', image:'' });

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem('coffee_items') || 'null');
    if (stored) setItems(stored);
    else {
      const seed = [
        { id:'1', name:'Espresso', price:70, description:'Strong and black', available:true, image:'' },
        { id:'2', name:'Cappuccino', price:120, description:'Milk and foam', available:true, image:'' }
      ];
      localStorage.setItem('coffee_items', JSON.stringify(seed));
      setItems(seed);
    }
  },[]);

  const saveItems = (next) => { setItems(next); localStorage.setItem('coffee_items', JSON.stringify(next)); };

  const startCreate = ()=>{ setEditing(null); setForm({ name:'', price:'', description:'', image:'' }); }
  const startEdit = (item)=>{ setEditing(item.id); setForm({ name:item.name, price:item.price, description:item.description, image:item.image||'' }); }

  const submit = (e)=>{
    e.preventDefault();
    if (!form.name) return alert('Name required');
    const price = parseFloat(form.price) || 0;
    if (editing) {
      const next = items.map(i=> i.id===editing ? {...i, name: form.name, price, description: form.description, image: form.image } : i);
      saveItems(next);
      setEditing(null);
    } else {
      const id = Date.now().toString();
      const next = [...items, { id, name: form.name, price, description: form.description, available:true, image: form.image }];
      saveItems(next);
    }
    setForm({ name:'', price:'', description:'', image:'' });
  };

  const del = (id)=>{ if (!confirm('Delete item?')) return; const next = items.filter(i=>i.id!==id); saveItems(next); };
  const toggle = (id)=> { const next = items.map(i=> i.id===id ? {...i, available:!i.available} : i); saveItems(next); };

  const filtered = items.filter(i=> i.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <h2>Admin — Manage Products</h2>
      <div className="d-flex mb-3">
        <input className="form-control me-2" placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn btn-success" onClick={startCreate}>Add New</button>
      </div>

      <div className="card mb-3 p-3">
        <form onSubmit={submit} className="row g-2 align-items-end">
          <div className="col-md-3">
            <label className="form-label">Name</label>
            <input className="form-control" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          </div>
          <div className="col-md-2">
            <label className="form-label">Price</label>
            <input className="form-control" value={form.price} onChange={e=>setForm({...form, price:e.target.value})} />
          </div>
          <div className="col-md-4">
            <label className="form-label">Description</label>
            <input className="form-control" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          </div>
          <div className="col-md-3">
            <label className="form-label">Image URL (optional)</label>
            <input className="form-control" value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
          </div>
          <div className="col-12">
            <button className="btn btn-primary me-2" type="submit">{editing ? 'Update' : 'Create'}</button>
            {editing && <button type="button" className="btn btn-outline-secondary" onClick={()=>{ setEditing(null); setForm({ name:'', price:'', description:'', image:'' }); }}>Cancel Edit</button>}
          </div>
        </form>
      </div>

      <div>
        {filtered.map(i=> (
          <div key={i.id} className="d-flex align-items-center justify-content-between border p-2 mb-2">
            <div style={{display:'flex', alignItems:'center'}}>
              <div style={{marginRight:12}}>
                {i.image ? <img src={i.image} alt={i.name} style={{maxWidth:80, borderRadius:6}} /> : <div style={{width:80,height:60,background:'#eee',display:'flex',alignItems:'center',justifyContent:'center'}}>No image</div>}
              </div>
              <div>
                <strong>{i.name}</strong><div className="text-muted">₹{i.price}</div>
                <div className="small">{i.description}</div>
              </div>
            </div>
            <div>
              <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>startEdit(i)}>Edit</button>
              <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>toggle(i.id)}>{i.available ? 'Hide' : 'Show'}</button>
              <button className="btn btn-sm btn-danger" onClick={()=>del(i.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
