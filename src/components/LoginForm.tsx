import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";

interface LoginFormProps {
  onGoogleLogin: () => void;
  onAppleLogin: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onGoogleLogin,
  onAppleLogin,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPasswordField, setShowPasswordField] = useState(false);

  // Lista de sugestões de email
  const emailSuggestions = [
    "@gmail.com",
    "@fmailler.com",
    "@hotmail.com",
    "@yahoo.com",
    "@icloud.com",
    "@outlook.com",
  ];

  // Filtra sugestões baseado no que foi digitado
  const getFilteredSuggestions = () => {
    if (!email || email.includes("@")) return [];
    return emailSuggestions.map((domain) => email + domain);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setShowDropdown(value.length > 0 && !value.includes("@"));
  };

  const handleSuggestionClick = (suggestion: string) => {
    setEmail(suggestion);
    setShowDropdown(false);
  };

  const handleLoginClick = () => {
    if (email.length > 0 && !showPasswordField) {
      setShowPasswordField(true);
    } else if (showPasswordField && password.length > 0) {
      // Aqui seria a lógica de login
      console.log("Login com:", { email, password });
    }
  };

  const handleEmailBlur = () => {
    // Delay para permitir clique na sugestão
    setTimeout(() => setShowDropdown(false), 150);
  };

  return (
    <div className="max-w-sm mx-auto w-full">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex justify-center items-center space-x-4 mb-2">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome to OrangeX
          </h1>
          <button className="register-btn">Register</button>
        </div>
      </div>

      {/* Email Form */}
      <div
        className={`space-y-4 ${showPasswordField ? "space-y-4" : "space-y-6"}`}
        style={{ overflow: "visible" }}
      >
        {/* Email Field with Dropdown */}
        <div className="relative" style={{ overflow: "visible" }}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <Input
            type="email"
            placeholder="Enter your login email"
            value={email}
            onChange={handleEmailChange}
            onBlur={handleEmailBlur}
            onFocus={() =>
              email.length > 0 && !email.includes("@") && setShowDropdown(true)
            }
            className="input-field"
          />

          {/* Email Suggestions Dropdown */}
          {showDropdown && getFilteredSuggestions().length > 0 && (
            <div
              className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg mt-1"
              style={{ maxHeight: "none", overflow: "visible", zIndex: 99999 }}
            >
              {getFilteredSuggestions().map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-gray-700 text-base border-b border-gray-100 last:border-b-0"
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Password Field - aparece após clicar em login */}
        {showPasswordField && (
          <div className="relative animate-fade-in">
            {/* Forgot Password Link */}
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <button className="text-sm text-orange-500 hover:text-orange-600 font-medium">
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Please enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* Login Button - fica laranja quando começa a digitar */}
        <Button
          onClick={handleLoginClick}
          className={`w-full transition-colors duration-300 ${
            email.length > 0
              ? "orange-btn"
              : "bg-gray-300 hover:bg-gray-400 text-gray-600"
          }`}
        >
          {showPasswordField ? "Log In" : "Continue"}
        </Button>

        {/* Divider */}
        <div className={`relative ${showPasswordField ? "my-4" : "my-8"}`}>
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">Or log in with</span>
          </div>
        </div>

        {/* Social Login */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={onAppleLogin}
            className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.875 2.937A.37.37 0 0 1 7.5 2.57C7.5 1.15 8.676 0 10.124 0a.37.37 0 0 1 .375.367c0 1.42-1.175 2.57-2.624 2.57"
                fill="#374151"
              />
              <path
                d="M7.875 2.937A.37.37 0 0 1 7.5 2.57C7.5 1.15 8.676 0 10.124 0a.37.37 0 0 1 .375.367c0 1.42-1.175 2.57-2.624 2.57m5.475 7.731c.145.106.192.3.11.458C12.14 13.712 11.087 15 10.125 15c-.448 0-.888-.142-1.317-.418a1.99 1.99 0 0 0-2.073-.044c-.52.305-1.015.462-1.485.462-1.415 0-3.75-4.267-3.75-6.608 0-2.5 1.339-4.406 3.375-4.406q1.437-.001 2.48.419c.294.118.627.11.914-.025.564-.266 1.308-.394 2.23-.394 1.127 0 2.11.55 2.926 1.615a.36.36 0 0 1-.075.514c-.911.67-1.35 1.421-1.35 2.277 0 .855.439 1.607 1.35 2.276"
                fill="#374151"
              />
              <path
                d="M13.35 10.668c.145.106.192.3.11.458C12.14 13.712 11.087 15 10.125 15c-.448 0-.888-.142-1.317-.418a1.99 1.99 0 0 0-2.073-.044c-.52.305-1.015.462-1.485.462-1.415 0-3.75-4.267-3.75-6.608 0-2.5 1.339-4.406 3.375-4.406q1.437-.001 2.48.419c.294.118.627.11.914-.025.564-.266 1.308-.394 2.23-.394 1.127 0 2.11.55 2.926 1.615a.36.36 0 0 1-.075.514c-.911.67-1.35 1.421-1.35 2.277 0 .855.439 1.607 1.35 2.276"
                fill="#374151"
              />
            </svg>
          </button>
          <button
            onClick={onGoogleLogin}
            className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
