
import React from 'react';
import { Product } from '../../sanity/types/product';
import Gallery from '../shared/Gallery';
import Info from '../shared/Info';
import ImpactCard from '../shared/ImpactCard';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const impactMessage = product.description && product.description.includes("eco-friendly") ? "This product has a positive environmental impact." : undefined;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden p-4 flex flex-col h-full">
      <Gallery images={product.images} altText={product.name || 'Product image'} />
      <Info name={product.name} description={product.description} price={product.price} />
      <ImpactCard message={impactMessage} />
    </div>
  );
};

export default ProductCard;
