import React, { useState } from 'react';

function validatePasswordRules(pw){
  if (typeof pw !== 'string') return false;
  if (pw.length !== 8) return false;
  if (!/^[A-Za-z0-9]{8}$/.test(pw)) return false;
  if (!/[A-Za-z]/.test(pw)) return false;
  if (!/[0-9]/.test(pw)) return false;
  return true;
}

export default function Signup({ onSignup, onCancel }){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    if (!validatePasswordRules(password)) {
      setError('Password must be exactly 8 characters, letters and numbers only.'); return;
    }
    const users = JSON.parse(localStorage.getItem('coffee_users') || '[]');
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      setError('User with this email already exists.'); return;
    }
    const newUser = { email, password, role };
    users.push(newUser);
    localStorage.setItem('coffee_users', JSON.stringify(users));
    setSuccess('Signup successful. You are now logged in.');
    onSignup({ email, role });
  };

  return (
    <div className="card p-4">
      <h3>Sign up</h3>
      <form onSubmit={submit}>
        <div className="mb-2"><input required className="form-control" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div className="mb-2"><input required className="form-control" placeholder="Password (8 chars)" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div className="mb-2"><input required className="form-control" placeholder="Confirm Password" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} /></div>
        <div className="mb-2">
          <select className="form-select" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <div className="d-flex align-items-center">
          <button className="btn btn-success me-2">Create account</button>
          <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
