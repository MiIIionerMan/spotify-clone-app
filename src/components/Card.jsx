// src/components/Card.jsx
import React from 'react';

function Card({ title, image }) {
  return (
    <div className="bg-zinc-800 p-4 rounded-lg hover:bg-zinc-700 transition duration-300 cursor-pointer">
      <img src={image} alt={title} className="rounded mb-2" />
      <p className="text-white font-medium">{title}</p>
    </div>
  );
}

export default Card;

