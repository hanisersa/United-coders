






import Image from 'next/image';

const DestinationCard = ({ 
  imageSrc, 
  title = "MAYA, FRANCE", 
  views = "12K" ,
  className = "",
}) => {
  return (
    <div 
      className="relative w-[236px] h-[352px] rounded-[17px] overflow-hidden shadow-[0_10px_17.8px_rgba(0,0,0,0.25)] group cursor-pointer mb-8"
    >
      {/* 1. Main Background Image */}
      <Image 
        src={imageSrc} 
        alt={title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110"
        sizes="236px"
      />

      {/* 2. Dark Overlay (From Figma: #000000 20%) */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

      {/* 3. Content Layer (Layout: Justify Space-Between, Padding 10px) */}
      <div className="absolute inset-0 p-[10px] flex flex-col justify-between z-10">
        
        {/* Top Section: User Info */}
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white">
            {/* Placeholder for user avatar */}
            <Image src="/avatar-placeholder.jpg" alt="User" fill className="object-cover" /> 
          </div>
          <span className="text-white text-xs font-bold uppercase tracking-wide drop-shadow-md">
            {title}
          </span>
        </div>

        {/* Bottom Section: Views & Mini Avatars */}
        <div className="flex items-end justify-between">
          <span className="text-white text-xs font-medium drop-shadow-md">
            +{views} views
          </span>

          {/* Overlapping Avatars (Bottom Right) */}
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-6 h-6 rounded-full border border-white bg-gray-300 overflow-hidden relative">
                 {/* You can pass these images as props too, using placeholders for now */}
                 <Image src={`/avatar-placeholder.jpg`} alt="Viewer" fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;