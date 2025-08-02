// src/ProfileCard.js
import React from 'react';
import './ProfileCard.css';

const ProfileCard = () => {
  return (
    <div className="card">
      
      <h2>Ved Prakash Mandal</h2>
      <p className="title">MERN STACK DEVELOPER</p>
      <p></p>
      <div className="buttons">
        <button>Follow</button>
        <button>Message</button>
      </div>
    </div>
  );
};

export default ProfileCard;
