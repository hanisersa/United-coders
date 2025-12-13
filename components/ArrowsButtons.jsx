import Image from 'next/image';

const NavButtons = ({ onPrev, onNext }) => {
  // Shared classes for both buttons to keep code clean
  const buttonClasses = "flex items-center justify-center w-[50px] h-[50px] bg-white dark:bg-gray-800 rounded-[46px] shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700 active:scale-95 transition-all duration-200 cursor-pointer p-[10px] mt-[30px]";

  return (
    // "Flow: Horizontal" & "Gap: 10px"
    <div className="flex flex-row gap-[10px] mt-4">
      
      {/* Left Button */}
      <button 
        onClick={onPrev} 
        className={buttonClasses}
        aria-label="Previous"
      >
        <Image 
          src="/chevron-right.png" 
          alt="Left Arrow" 
          width={24} 
          height={24} 
          className="object-contain dark:invert"
        />
      </button>

      {/* Right Button */}
      <button 
        onClick={onNext} 
        className={buttonClasses}
        aria-label="Next"
      >
        <Image 
          src="/chevron-left.png" 
          alt="Right Arrow" 
          width={24} 
          height={24} 
          className="object-contain dark:invert"
        />
      </button>
    </div>
  );
};

export default NavButtons;