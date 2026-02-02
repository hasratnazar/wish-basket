
import React from 'react';

interface ImpactCardProps {
  message?: string;
}

const ImpactCard: React.FC<ImpactCardProps> = ({ message }) => {
  if (!message) {
    return null; // Don't render if no message is provided
  }

  return (
    <div className="bg-green-100 text-green-800 p-3 rounded-md mt-4 text-sm">
      {message}
    </div>
  );
};

export default ImpactCard;
