import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

interface QRCodeProps {
  value: string;
  size?: number;
  className?: string;
}

const QRCode: React.FC<QRCodeProps> = ({ value, size = 200, className = '' }) => {
  return (
    <div className={`flex justify-center ${className}`}>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <QRCodeSVG 
          value={value} 
          size={size}
          level="H"
          includeMargin
        />
      </div>
    </div>
  );
};

export default QRCode;