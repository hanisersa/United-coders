export default function Header() {
  return (
    <header className="py-12 px-8 text-center bg-white dark:bg-black font-montserrat">
      <div className="inline-block rounded-[40px] mb-4" style={{ 
        width: '202px', 
        height: '37px', 
        backgroundColor: '#EDF3FF',
        paddingTop: '8px',
        paddingRight: '13px',
        paddingBottom: '8px',
        paddingLeft: '13px',
        gap: '10px'
      }}>
        <p className="text-blue-600 text-center font-montserrat font-normal text-[16px] leading-[129%] tracking-[0.08em]">
          RATING & REVIEWS
        </p>
      </div>
      <h1 className="text-3xl lg:text-4xl font-black text-black dark:text-white mb-4 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
        TRUSTED BY PEOPLE
      </h1>
      <p className="dark:text-white">
        Lorem ipsum dolor sit amet consectetur. Vitae sem
      </p>
      <p className="dark:text-white">
        elementum donec augue in rhoncus
      </p>
    </header>
  );
}