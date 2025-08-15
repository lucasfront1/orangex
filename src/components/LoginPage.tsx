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
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <PageHeader />

      {/* Main Content */}
      <div className="flex-1 flex items-start justify-center pt-32 p-8">
        <div className="w-full max-w-4xl">
          {/* Login Card */}
          <div
            className="bg-white rounded-2xl shadow-2xl"
            style={{ overflow: "visible" }}
          >
            <div className="flex min-h-[402px]" style={{ overflow: "visible" }}>
              {/* Left Side - Email Login */}
              <div
                className="w-[525px] min-h-[402px] p-8 flex flex-col justify-center"
                style={{ backgroundColor: "#FFFFFF", overflow: "visible" }}
              >
                <LoginForm
                  onGoogleLogin={handleGoogleLogin}
                  onAppleLogin={handleAppleLogin}
                />
              </div>

              {/* Right Side - QR Login */}
              <QRLoginSection />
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
