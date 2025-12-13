// components/Heading/HeadingFlexible.jsx
import React from 'react';

const Heading = ({
  title = "TOP DESTINATIONS",
  showBorder = true,
  borderColor = "border-gray-800",
  textColor = "text-gray-900",
  className = "",
  containerClassName = "",
  textClassName = "",
  borderClassName = ""
}) => {
  return (
    <div className={`flex flex-col gap-2 mb-8 ${containerClassName} ${className}`}>
      {/* Text with Bebas Neue font */}
      <h1 
        className={`font-['Bebas_Neue'] font-normal not-italic text-[48px] tracking-[0.08em] text-center uppercase opacity-100 antialiased ${textColor} ${textClassName}`}
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          lineHeight: '96%',
          letterSpacing: '8%'
        }}
      >
        {title}
      </h1>
      
      {/* Bottom border */}
      {showBorder && (
        <div 
          className={`
            w-3/5
            self-center
            h-[2px]
            ${borderColor}
            opacity-100
            ${borderClassName}
          `}
          style={{
            borderBottomWidth: '2px',
            borderBottomStyle: 'solid'
          }}
        />
      )}
    </div>
  );
};

export default Heading;