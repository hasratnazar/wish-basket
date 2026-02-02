
import React from 'react';
import Image from 'next/image';

interface GalleryProps {
  images?: { asset: { url: string } }[];
  altText?: string;
}

const Gallery: React.FC<GalleryProps> = ({ images, altText = 'Product image' }) => {
  if (!images || images.length === 0) {
    return <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded-md">No Image</div>;
  }

  return (
    <div className="relative w-full h-48 mb-4">
      <Image
        src={images[0].asset.url}
        alt={altText}
        layout="fill"
        objectFit="cover"
        className="rounded-md"
      />
    </div>
  );
};

export default Gallery;
