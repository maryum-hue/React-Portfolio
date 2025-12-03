// src/components/Navbar.jsx
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css'
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Skills', path: '/skill' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  {/*state toggle theme*/}
const [light, setLight] = useState(false);
useEffect(() => {
  document.body.style.backgroundColor = light ? "black" : "white";
}, [light]);

 {/*state for menu toggle*/}
const [menuOpen, setMenuOpen] = useState(false);
const navigate = useNavigate();

  return (
    <div className="container-fluid nav-container">
    <nav className="navbar container">
      <div className="navbar-logo">
           <div className="side-logo"></div>
        <NavLink to="/">MyPortfolio</NavLink>
      </div>
<ul className="navbar-links">
  {navItems.map(item => {
    // Convert '/' to 'home' and remove leading '/' for others
    const targetId = item.path === '/' ? 'home' : item.path.replace('/', '');

    return (
      <li key={item.name}>
        <a 
          href={`#${targetId}`}
          onClick={(e) => {
            e.preventDefault();
            const section = document.querySelector(`#${targetId}`);
            if (section) section.scrollIntoView({ behavior: 'smooth' });
            setMenuOpen(false); // close mobile menu if open
          }}
        >
          {item.name}
        </a>
      </li>
    );
  })}
</ul>


      <div className='me-3 nav-icons'>
     
      <a href="https://github.com/maryum-hue" target="_blank" rel="noopener noreferrer">
    <i className="fab fa-github me-3"></i>
  </a>

  {/* LinkedIn */}
  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
    <i className="fab fa-linkedin-in me-3"></i>
  </a>
  <i className="fa-solid fa-user me-3" onClick={() => navigate("/login")}></i>


     {/* togggle icon for day & night */}
 
   <div className="mobile-toggle" onClick={() => setMenuOpen(prev => !prev)}>
 <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffffff"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
</div>
      
  </div>

 </nav>

{menuOpen && (
  <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)}>
    <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
      <div className="mobile-menu-header">
        <button className="close-menu" onClick={() => setMenuOpen(false)}>
          <i className="fa-solid fa-times"></i>
        </button>
      </div>
      <ul className="mobile-menu-items">
        {navItems.map(item => (
          <li key={item.name} className="mobile-menu-item">
<NavLink 
  to={item.path} // replace this with <a> like above
  onClick={(e) => {
    e.preventDefault();
    const section = document.querySelector(`#${item.path.replace("/", "")}`);
    if (section) section.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }}
>
  {item.name}
</NavLink>

          </li>
        ))}
      </ul>
    </div>
  </div>
)}
  </div>
);
};

export default Navbar;
