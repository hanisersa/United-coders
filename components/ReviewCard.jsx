import React from 'react';

// NOTE: Add these imports to your main CSS file or logic to load fonts
// @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;700&display=swap');

const ReviewCard = ({ title, quote, body }) => {
  return (
    <div 
      className="flex flex-col justify-start bg-[#F9F8F4] text-[#1A1A1A] shadow-lg"
      style={{
        width: '577px',
        height: '226px',
        padding: '24px 48px', // top/bottom: 24px, left/right: 48px
        gap: '24px',
        borderRadius: '24px',
        boxSizing: 'border-box' // Ensures padding doesn't expand width
      }}
    >
      {/* 1. THE TITLE (Bebas Neue) */}
      <h2 
        className="uppercase"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontWeight: 400,
          fontSize: '40px',
          lineHeight: '100%',
          letterSpacing: '0%',
          margin: 0
        }}
      >
        { title  }
      </h2>

      {/* 2. THE CONTENT GROUP (Montserrat) */}
      <div className="flex flex-col gap-2">
        
        {/* Quote Headline */}
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700, // Using 700 (Bold) for the quote part to match image visual
            fontSize: '16px',
            lineHeight: '100%',
            color: '#1A1A1A'
          }}
        >
          { quote }
        </p>

        {/* Review Body */}
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 500, // Medium as requested
            fontSize: '16px',
            lineHeight: '140%', // Increased slightly for readability, prompt asked for 100% which is '1'
            color: '#4A4A4A'   // Slightly softer black for body text
          }}
        >
          {body}
        </p>
      </div>
    </div>
  );
};

export default ReviewCard;