import React, { useState } from 'react';

function validatePasswordRules(pw){
  if (typeof pw !== 'string') return false;
  if (pw.length !== 8) return false;
  if (!/^[A-Za-z0-9]{8}$/.test(pw)) return false;
  if (!/[A-Za-z]/.test(pw)) return false;
  if (!/[0-9]/.test(pw)) return false;
  return true;
}

export default function Login({ onLogin, onSwitchSignup }){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (!validatePasswordRules(password)) {
      setError('Password must be exactly 8 characters, containing letters and numbers only.');
      return;
    }
    const users = JSON.parse(localStorage.getItem('coffee_users') || '[]');
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && (u.role===role || (role==='admin' && u.role==='admin')));
    if (!found) {
      setError('Invalid email, role, or password.');
      return;
    }
    onLogin({ email: found.email, role: found.role || 'user' });
  };

  return (
    <div className="card p-4">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div className="mb-2">
          <input required className="form-control" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="mb-2">
          <input required className="form-control" placeholder="Password (8 chars)" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div className="mb-2">
          <select className="form-select" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="d-flex align-items-center">
          <button className="btn btn-primary me-2">Login</button>
          <button type="button" className="btn btn-link" onClick={onSwitchSignup}>New user? Sign up</button>
        </div>
      </form>
    </div>
  );
}
