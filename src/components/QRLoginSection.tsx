import React from 'react';
import QRCode from './QRCode';

const QRLoginSection: React.FC = () => {
  return (
    <div className="w-[386px] min-h-[402px] p-6 flex flex-col" style={{ backgroundColor: '#FCFCFC' }}>
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Login with QR code
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Open your App, tap the "scan" icon in the top-right corner
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="w-40 h-40">
          <QRCode />
        </div>
      </div>

      <div className="text-center mt-auto mb-4">
        <p className="text-sm text-gray-500 font-medium">
          More than Trade, More than Future
        </p>
      </div>
    </div>
  );
};

export default QRLoginSection;