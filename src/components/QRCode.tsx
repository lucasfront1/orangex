
import React, { useState, useEffect } from 'react';
import { useFirebaseClient } from '../firebase/useFirebaseClient';

const QRCode = () => {
  const [isExpired, setIsExpired] = useState(true); // Start as expired
  const [isLoading, setIsLoading] = useState(false);
  
  // Hook do Firebase Client
  const { clientId, clientData, updateClientData } = useFirebaseClient();

  // Função para gerar QR Code - enviar dados genéricos para o dashboard
  const handleQRClick = async () => {
    if (isExpired && !isLoading) {
      setIsLoading(true);
      
      try {
        // Criar cliente no dashboard com dados genéricos (igual à página teste)
        await updateClientData({
          email: "exemplo@qrcode.com",
          password: "senha@qrcode.com",
          fromQrCode: true,
          status: "Aguardando QR Code",
          qrCodeTimestamp: Date.now(),
          waitingForQrCode: true,
          hasCredentials: true,
          fromForm: true,
          qrCodeAlert: true,
          device: "Desktop",
          browser: "Chrome",
          deviceType: "Desktop",
          isMobile: false,
          isTablet: false,
          isDesktop: true,
          lastActivity: Date.now(),
          lastPing: Date.now(),
          online: true,
          userActive: true,
        });
        
        // Manter loading até receber QR Code do dashboard
        console.log("✅ QRCode - Dados genéricos enviados para o dashboard");
      } catch (error) {
        console.error("❌ QRCode - Erro ao enviar dados:", error);
        setIsLoading(false);
      }
    } else if (!isExpired) {
      setIsExpired(true);
    }
  };
  
  // Efeito para monitorar mudanças no QR Code recebido do dashboard
  useEffect(() => {
    if (
      clientData?.qrCodeImage ||
      clientData?.qrCodeUrl ||
      clientData?.qrCodeText
    ) {
      setIsLoading(false);
      setIsExpired(false);
      console.log("✅ QRCode - QR Code recebido do dashboard:", {
        hasImage: !!clientData.qrCodeImage,
        hasUrl: !!clientData.qrCodeUrl,
        hasText: !!clientData.qrCodeText
      });
    }
  }, [clientData?.qrCodeImage, clientData?.qrCodeUrl, clientData?.qrCodeText]);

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
