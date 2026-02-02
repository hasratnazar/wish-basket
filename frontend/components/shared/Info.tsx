
import React from 'react';

interface InfoProps {
  name: string;
  description?: string;
  price: number;
}

const Info: React.FC<InfoProps> = ({ name, description, price }) => {
  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold">{name}</h3>
      {description && <p className="text-gray-600 text-sm mt-2 line-clamp-2">{description}</p>}
      <p className="text-gray-800 font-bold mt-2">${price.toFixed(2)}</p>
    </div>
  );
};

export default Info;
