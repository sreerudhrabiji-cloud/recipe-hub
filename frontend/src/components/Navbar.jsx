import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { UtensilsCrossed, Heart, PlusCircle, Camera, Search, User, LogOut } from 'lucide-react';
import { getFavorites } from '../services/api';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState(null);
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    const storedUser = localStorage.getItem('smartrecipe_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    const updateFavs = () => {
      const favs = getFavorites();
      setFavCount(favs.length);
    };
    updateFavs();
    window.addEventListener('storage', updateFavs);
    return () => window.removeEventListener('storage', updateFavs);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('smartrecipe_user');
    setCurrentUser(null);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass-nav">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '76px' }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
          <div style={{
            background: 'linear-gradient(135deg, #f97316, #ef4444)',
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)'
          }}>
            <UtensilsCrossed size={24} />
          </div>
          <div>
            <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' }}>
              Smart<span style={{ color: '#f97316' }}>Recipe</span>
            </span>
            <span style={{ display: 'block', fontSize: '0.65rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Discovery Platform
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/" style={{ fontWeight: isActive('/') ? '700' : '500', color: isActive('/') ? '#f97316' : '#334155' }}>
            Home
          </Link>
          <Link to="/explore" style={{ fontWeight: isActive('/explore') ? '700' : '500', color: isActive('/explore') ? '#f97316' : '#334155' }}>
            Explore
          </Link>
          <Link to="/favorites" style={{ fontWeight: isActive('/favorites') ? '700' : '500', color: isActive('/favorites') ? '#f97316' : '#334155', position: 'relative' }}>
            Favorites
            {favCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-14px',
                background: '#ef4444',
                color: '#fff',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '0.7rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700'
              }}>
                {favCount}
              </span>
            )}
          </Link>
          <Link to="/add-recipe" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
            <PlusCircle size={16} /> Add Recipe
          </Link>
          <Link to="/upload-food" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
            <Camera size={16} /> Upload Food
          </Link>
        </div>

        {/* User Account State */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600', fontSize: '0.9rem', color: '#0f172a' }}>
                <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#ffedd5', color: '#f97316', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span>{currentUser.name}</span>
              </Link>
              <button onClick={handleLogout} className="btn-icon" title="Logout" style={{ background: '#f1f5f9', color: '#64748b' }}>
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to="/login" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
