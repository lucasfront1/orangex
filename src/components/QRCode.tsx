
import React, { useState } from 'react';

const QRCode = () => {
  const [isExpired, setIsExpired] = useState(true); // Start as expired
  const [isLoading, setIsLoading] = useState(false);

  const handleQRClick = () => {
    if (isExpired && !isLoading) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setIsExpired(false);
      }, 2000);
    } else if (!isExpired) {
      setIsExpired(true);
    }
  };

  return (
    <div className="relative cursor-pointer group" onClick={handleQRClick}>
      {/* Cell phone background image - same size as QR code */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img 
          src="/lovable-uploads/2f714e7e-65f2-48bf-9ceb-74a27328e3b9.png" 
          alt="Cell phone"
          className={`w-full h-full object-contain transition-transform duration-500 ease-in-out ${
            !isExpired ? 'translate-x-0 opacity-100 group-hover:translate-x-20' : 'opacity-0'
          }`}
        />
      </div>
      
      {/* QR Code - slides more to the left on hover when not expired */}
      <div className={`relative z-10 transition-transform duration-500 ease-in-out ${
        !isExpired ? 'group-hover:-translate-x-20' : ''
      }`}>
        <img 
          src="/lovable-uploads/4c985709-7ebf-46f4-981e-58dc58f5d54a.png" 
          alt="QR Code"
          className="w-full h-full object-contain"
        />
      </div>
      
      {/* Expired overlay with black background */}
      {isExpired && !isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center rounded z-20">
          <svg className="w-6 h-6 mb-2" fill="none" stroke="white" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
          <span className="text-white font-medium text-sm">Expired</span>
        </div>
      )}
      
      {/* Loading overlay with spinner */}
      {isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center rounded z-20">
          <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full mb-2"></div>
          <span className="text-white font-medium text-sm">Loading...</span>
        </div>
      )}
    </div>
  );
};

export default QRCode;
