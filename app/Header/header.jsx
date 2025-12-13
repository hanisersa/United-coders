export default function Header() {
  return (
    <header className="py-12 px-8 text-center bg-white font-montserrat">
      <div className="inline-block px-4 py-2 rounded-lg mb-4" style={{ backgroundColor: '#EDF3FF' }}>
        <p className="text-blue-600 text-center font-montserrat" style={{ fontWeight: 400, fontSize: '16px', lineHeight: '129%', letterSpacing: '8%' }}>
          RATING & REVIEWS
        </p>
      </div>
      <h1 className="text-3xl lg:text-4xl font-black text-black mb-4 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
        TRUSTED BY PEOPLE
      </h1>
      <p className="text-gray-400 text-sm font-thin tracking-wide rounded-lg font-montserrat mx-auto max-w-2xl leading-tight">
        Lorem ipsum dolor sit amet consectetur. Vitae sem
      </p>
      <p className="text-gray-400 text-sm font-thin tracking-wide rounded-lg font-montserrat mx-auto max-w-2xl leading-tight">
        elementum donec augue in rhoncus
      </p>
    </header>
  );
}