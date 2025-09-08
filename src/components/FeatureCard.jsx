function FeatureCard({ image, cardType }) {
  const getHoverContent = () => {
    if (cardType === 'exchange') {
      return {
        bgColor: '#662ec5',
        text1: 'Why are all the stress just to send money?',
        text2: 'A trusted Hand is waiting.'
      };
    } else if (cardType === 'payment') {
      return {
        bgColor: '#842999',
        text1: 'You know your Card can\'t pay up to $6,000,',
        text2: 'Let\'s help.'
      };
    }
    return null;
  };

  const hoverContent = getHoverContent();

  return (
    <div
      className="group relative w-40 h-52 sm:w-48 sm:h-64 md:w-56 md:h-72 lg:w-60 lg:h-80 xl:w-64 xl:h-80 rounded-xl sm:rounded-2xl overflow-hidden bg-cover bg-center shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl"
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
    
      <div 
        className="absolute inset-0 -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out flex flex-col justify-center items-center p-4 text-white text-center"
        style={{ backgroundColor: hoverContent?.bgColor }}
      >
        <p className="text-sm sm:text-base lg:text-lg font-semibold mb-4 leading-tight">
          {hoverContent?.text1}
        </p>
        <p className="text-sm sm:text-base lg:text-lg font-bold">
          {hoverContent?.text2}
        </p>
      </div>
    </div>
  );
}

export default FeatureCard;