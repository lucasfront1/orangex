
import React from 'react';

interface SocialButtonProps {
  icon: React.ReactNode;
}

const SocialButton: React.FC<SocialButtonProps> = ({ icon }) => {
  return (
    <button className="social-btn">
      {icon}
    </button>
  );
};

export default SocialButton;
