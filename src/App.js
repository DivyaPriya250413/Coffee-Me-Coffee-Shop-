import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import WelcomePage from './components/WelcomePage';
import Login from './components/Login';
import Signup from './components/Signup';
import UserHome from './components/UserHome';
import Shop from './components/Shop';
import Payment from './components/Payment';
import OrderConfirmation from './components/OrderConfirmation';
import AdminHome from './components/AdminHome';
import AdminDashboard from './components/AdminDashboard';

export default function App(){
  const [page, setPage] = useState('welcome');
  const [session, setSession] = useState(null);
  const [cartItem, setCartItem] = useState(null);

  useEffect(()=>{
    if (!localStorage.getItem('coffee_users')) {
      const admin = { email: 'admin@coffee.com', password: 'adm1n123', role: 'admin' };
      localStorage.setItem('coffee_users', JSON.stringify([admin]));
    }
    const sess = JSON.parse(localStorage.getItem('coffee_session') || 'null');
    if (sess) {
      setSession(sess);
      setPage(sess.role === 'admin' ? 'adminhome' : 'userhome');
    }
  }, []);

  const handleNavigate = (p) => setPage(p);
  const handleLogin = (user) => {
    localStorage.setItem('coffee_session', JSON.stringify(user));
    setSession(user);
    setPage(user.role === 'admin' ? 'adminhome' : 'userhome');
  };
  const handleLogout = ()=>{
    localStorage.removeItem('coffee_session');
    setSession(null);
    setPage('welcome');
  };

  const startOrder = (item) => { setCartItem(item); setPage('payment'); };

  const confirmOrder = (order) => {
    const orders = JSON.parse(localStorage.getItem('coffee_orders') || '[]');
    orders.push(order);
    localStorage.setItem('coffee_orders', JSON.stringify(orders));
    setCartItem(null);
    setPage('orderconf');
  };

  return (
    <div className="container py-4">
      <Navbar onNavigate={handleNavigate} onLogout={handleLogout} session={session} />
      {page === 'welcome' && <WelcomePage onEnter={()=>setPage('login')} />}
      {page === 'login' && <Login onLogin={handleLogin} onSwitchSignup={()=>setPage('signup')} />}
      {page === 'signup' && <Signup onSignup={handleLogin} onCancel={()=>setPage('welcome')} />}
      {page === 'userhome' && <UserHome onGoShop={()=>setPage('shop')} />}
      {page === 'shop' && <Shop onOrder={startOrder} />}
      {page === 'payment' && <Payment item={cartItem} onConfirm={confirmOrder} onCancel={()=>setPage('shop')} />}
      {page === 'orderconf' && <OrderConfirmation onBackHome={()=>setPage('userhome')} />}
      {page === 'adminhome' && <AdminHome onManage={()=>setPage('admindash')} />}
      {page === 'admindash' && <AdminDashboard />}
      <footer className="mt-5 text-center text-muted">&copy; Coffee Shop</footer>
    </div>
  );
}
