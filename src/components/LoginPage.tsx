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
          <div className="mt-2">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-lg">O</span>
            </div>
          </div>
        </div>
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
