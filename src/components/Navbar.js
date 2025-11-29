import React from 'react';

export default function Navbar({ onNavigate, onLogout, session }){
  return (
    <header className="d-flex justify-content-between align-items-center mb-4">
      <h1 className="brand" style={{cursor:'pointer'}} onClick={()=>onNavigate('welcome')}>Coffee Shop</h1>
      <div>
        {!session && <button className="btn btn-outline-primary me-2" onClick={()=>onNavigate('login')}>Login</button>}
        {!session && <button className="btn btn-outline-success me-2" onClick={()=>onNavigate('signup')}>Sign up</button>}
        {session && session.role === 'user' && <button className="btn btn-outline-primary me-2" onClick={()=>onNavigate('userhome')}>Home</button>}
        {session && session.role === 'admin' && <button className="btn btn-outline-secondary me-2" onClick={()=>onNavigate('adminhome')}>Admin Home</button>}
        {session && <button className="btn btn-outline-dark" onClick={onLogout}>Logout</button>}
      </div>
    </header>
  );
}
