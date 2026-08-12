import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, ExternalLink, ShoppingBag, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: '#0f172a', color: '#f8fafc', paddingTop: '4rem', paddingBottom: '2rem', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          
          {/* Column 1: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}>
                <UtensilsCrossed size={20} />
              </div>
              <span style={{ fontSize: '1.3rem', fontWeight: '800', color: '#ffffff' }}>
                Smart<span style={{ color: '#f97316' }}>Recipe</span>
              </span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              Discover recipes by name or ingredients you have at home. Reduce food waste and cook delicious meals effortless.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '1.2rem', fontFamily: 'Outfit, sans-serif' }}>Explore SmartRecipe</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
              <li><Link to="/" style={{ color: '#cbd5e1' }}>Home Platform</Link></li>
              <li><Link to="/explore" style={{ color: '#cbd5e1' }}>Search & Filter Recipes</Link></li>
              <li><Link to="/upload-food" style={{ color: '#cbd5e1' }}>AI Food Recognition</Link></li>
              <li><Link to="/add-recipe" style={{ color: '#cbd5e1' }}>Share Your Recipe</Link></li>
              <li><Link to="/favorites" style={{ color: '#cbd5e1' }}>Saved Favorites</Link></li>
            </ul>
          </div>

          {/* Column 3: Cuisines */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '1.2rem', fontFamily: 'Outfit, sans-serif' }}>Popular Cuisines</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Indian', 'Chinese', 'Italian', 'Mexican', 'Japanese', 'Mediterranean', 'American'].map((c) => (
                <Link key={c} to={`/explore?cuisine=${c}`} style={{
                  padding: '0.3rem 0.75rem',
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  color: '#e2e8f0'
                }}>
                  {c}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Quick Grocery Integrations */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '1.2rem', fontFamily: 'Outfit, sans-serif' }}>Missing Ingredients Grocery Links</h4>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Order missing ingredients directly from fast delivery grocery platforms:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <a href="https://blinkit.com" target="_blank" rel="noopener noreferrer" className="grocery-btn blinkit">
                Blinkit <ExternalLink size={12} />
              </a>
              <a href="https://www.swiggy.com/instamart" target="_blank" rel="noopener noreferrer" className="grocery-btn instamart">
                Instamart <ExternalLink size={12} />
              </a>
              <a href="https://www.zeptonow.com" target="_blank" rel="noopener noreferrer" className="grocery-btn zepto">
                Zepto <ExternalLink size={12} />
              </a>
              <a href="https://www.bigbasket.com" target="_blank" rel="noopener noreferrer" className="grocery-btn bigbasket">
                BigBasket <ExternalLink size={12} />
              </a>
            </div>
          </div>

        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: '#64748b' }}>
          <p>© 2026 SmartRecipe Platform. Built with MERN Stack.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            Designed with <Heart size={14} color="#ef4444" fill="#ef4444" /> for Food Enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
