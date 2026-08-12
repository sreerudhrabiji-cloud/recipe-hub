import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User as UserIcon, Heart, PlusCircle, LogOut } from 'lucide-react';
import { getFavorites } from '../services/api';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('smartrecipe_user');
    if (!stored) {
      navigate('/login');
    } else {
      setUser(JSON.parse(stored));
      setFavCount(getFavorites().length);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('smartrecipe_user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="container" style={{ paddingTop: '3.5rem', paddingBottom: '4rem', maxWidth: '600px' }}>
      <div style={{ background: '#ffffff', padding: '2.5rem', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 8px 30px rgba(0,0,0,0.04)', textAlign: 'center' }}>
        
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #f97316, #ef4444)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
          fontWeight: '800',
          margin: '0 auto 1.25rem auto'
        }}>
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h2 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '0.25rem' }}>
          {user.name}
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '2rem' }}>
          {user.email}
        </p>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1.25rem', background: '#fafaf9', borderRadius: '16px', marginBottom: '2rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Saved Favorites</span>
            <h3 style={{ fontSize: '1.6rem', color: '#ef4444', marginTop: '0.2rem' }}>{favCount}</h3>
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Account Status</span>
            <h3 style={{ fontSize: '1.2rem', color: '#16a34a', marginTop: '0.4rem' }}>Active Member</h3>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Link to="/favorites" className="btn btn-outline" style={{ justifyContent: 'center' }}>
            <Heart size={18} color="#ef4444" /> View Saved Favorites
          </Link>
          <Link to="/add-recipe" className="btn btn-secondary" style={{ justifyContent: 'center' }}>
            <PlusCircle size={18} /> Create New Recipe
          </Link>
          <button onClick={handleLogout} className="btn btn-outline" style={{ justifyContent: 'center', color: '#dc2626', borderColor: '#fca5a5' }}>
            <LogOut size={18} /> Log Out
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;
