import React, { useState, useEffect } from "react";
import "../styles/Client.css";
import { db } from "../config/Firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

const ClientPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "clients"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, snapshot => {
      const fetchedClients = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      }));
      setClients(fetchedClients);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (clients.length > 0) {
      const interval = setInterval(() => {
        setActiveIndex(prev => (prev + 1) % clients.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [clients.length]);

  // If loading or no clients, show a simple loading message
  if (loading) {
    return (
      <div className="clients-container">
        <div className="clients-content">
          <p style={{ color: "white", textAlign: "center" }}>Loading clients...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="clients-container">
      <div className="clients-content">
        <div className="testimonials-section">
          <div className="testimonials-header">
            <h2 className="section-subtitle">What Clients Say</h2>
            <h3 className="section-title">Client Testimonials</h3>
            <p className="section-description">
              Trusted by companies and individuals worldwide
            </p>
          </div>

          <div className="testimonials-slider">
            <div 
              className="testimonials-track"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {clients.map((client, index) => (
                <div key={client.id} className="testimonial-card">
                  <div className="testimonial-header">
                    <div className="client-image">
                      <img src={client.image || "https://randomuser.me/api/portraits/women/32.jpg"} alt={client.name} />
                    </div>
                    <div className="client-info">
                      <h4>{client.name}</h4>
                      <p className="client-role">{client.role}</p>
                      <p className="client-project">{client.project}</p>
                    </div>
                  </div>
                  
                  <div className="rating">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="star">★</span>
                    ))}
                  </div>
                  
                  <blockquote className="testimonial-text">
                    "{client.testimonial}"
                  </blockquote>
                  
                  <div className="quote-icon">
                    <i className="fas fa-quote-right"></i>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="slider-controls">
            <button 
              className="slider-btn prev"
              onClick={() => setActiveIndex(prev => prev === 0 ? clients.length - 1 : prev - 1)}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            
            <div className="slider-dots">
              {clients.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
            
            <button 
              className="slider-btn next"
              onClick={() => setActiveIndex(prev => (prev + 1) % clients.length)}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        <div className="clients-visual">
          <div className="floating-circles">
            <div className="circle circle-1"></div>
            <div className="circle circle-2"></div>
            <div className="circle circle-3"></div>
            <div className="circle circle-4"></div>
          </div>
          

        </div>
      </div>
    </div>
  );
};

export default ClientPage;