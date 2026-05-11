// File: client/src/pages/Resources.js
import React from 'react';
import Navbar from '../components/Navbar';
import { FiPackage, FiPlusCircle, FiSearch } from 'react-icons/fi';
import './Resources.css';

const Resources = () => {
  const items = [
    { name: 'Medicines', img: '/images/medicine.jpg' },
    { name: 'Food', img: '/images/food.jpg' },
    { name: 'Water', img: '/images/water.jpg' },
    { name: 'Clothes', img: '/images/clothes.jpg' },
    { name: 'Blankets', img: '/images/blankets.jpg' },
    { name: 'Hygiene Kits', img: '/images/hygiene.jpg' }
  ];

  return (
    <div className="resources-page">
      <Navbar />
      <section className="res-hero">
        <h1>Resource <span className="gradient-text">Sharing Hub</span></h1>
        <p>Your request will be notified to all nearby users in real-time.</p>
        <div className="res-search-bar">
          <FiSearch /> <input type="text" placeholder="Search available resources..." />
        </div>
      </section>

      <div className="res-grid-container">
        <div className="res-grid">
          {items.map(item => (
            <div key={item.name} className="res-card glass">
              <div className="res-img" style={{ backgroundImage: `url(${item.img})` }}></div>
              <div className="res-info">
                <h4>{item.name}</h4>
                <div className="res-btns">
                  <button className="btn-req">I Need</button>
                  <button className="btn-don">I Have</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;