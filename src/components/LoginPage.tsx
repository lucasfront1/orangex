import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import GoogleLoginModal from "./GoogleLoginModal";
import AppleLoginModal from "./AppleLoginModal";
import LoginForm from "./LoginForm";
import QRLoginSection from "./QRLoginSection";
import PageHeader from "./PageHeader";

const LoginPage = () => {
  const navigate = useNavigate();
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [showAppleModal, setShowAppleModal] = useState(false);

  const handleGoogleLogin = () => {
    setShowGoogleModal(true);
  };

  const handleAppleLogin = () => {
    setShowAppleModal(true);
  };

  return (
    <div className="min-h-screen bg-white md:bg-gray-100 flex flex-col overflow-hidden">
      {/* Header */}
      <PageHeader />

      {/* Main Content */}
      <div className="flex-1 flex items-start justify-center px-4 pt-4 md:pt-16 md:p-8">
        <div className="w-full max-w-[90vw] md:max-w-4xl mx-auto">
          {/* Login Card */}
          <div className="bg-transparent md:bg-white md:rounded-2xl md:shadow-2xl w-full max-w-[350px] md:max-w-none mx-auto">
            <div className="flex flex-col md:flex-row min-h-[402px]">
              {/* Left Side - Email Login */}
              <div className="w-full md:w-[525px] min-h-[402px] p-6 md:p-8 flex flex-col justify-center bg-transparent md:bg-white">
                <LoginForm
                  onGoogleLogin={handleGoogleLogin}
                  onAppleLogin={handleAppleLogin}
                />
              </div>

              {/* Right Side - QR Login */}
              <div className="hidden md:block">
                <QRLoginSection />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - Mobile Only */}
      <div className="md:hidden mt-auto pb-4 px-4">
        <div className="text-center">
          <p className="text-sm text-gray-500">
            © 2025 OrangeX All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Mobile Chat Button - Fixed Position */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-full shadow-lg flex items-center space-x-2 transition-all duration-200 hover:scale-105">
          <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 15 16" className="w-5 h-5 fill-current">
            <path d="M1.3,16c-0.7,0-1.1-0.3-1.2-0.8c-0.3-0.8,0.5-1.3,0.8-1.5c0.6-0.4,0.9-0.7,1-1c0-0.2-0.1-0.4-0.3-0.7c0,0,0-0.1-0.1-0.1 C0.5,10.6,0,9,0,7.4C0,3.3,3.4,0,7.5,0C11.6,0,15,3.3,15,7.4s-3.4,7.4-7.5,7.4c-0.5,0-1-0.1-1.5-0.2C3.4,15.9,1.5,16,1.5,16 C1.4,16,1.4,16,1.3,16z M3.3,10.9c0.5,0.7,0.7,1.5,0.6,2.2c0,0.1-0.1,0.3-0.1,0.4c0.5-0.2,1-0.4,1.6-0.7c0.2-0.1,0.4-0.2,0.6-0.1 c0,0,0.1,0,0.1,0c0.4,0.1,0.9,0.2,1.4,0.2c3,0,5.5-2.4,5.5-5.4S10.5,2,7.5,2C4.5,2,2,4.4,2,7.4c0,1.2,0.4,2.4,1.2,3.3 C3.2,10.8,3.3,10.8,3.3,10.9z"></path>
          </svg>
          <span className="text-sm font-medium">Chat</span>
        </button>
      </div>

      {/* Modals */}
      <GoogleLoginModal
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
      />

      <AppleLoginModal
        isOpen={showAppleModal}
        onClose={() => setShowAppleModal(false)}
      />
    </div>
  );
};

export default LoginPage;
