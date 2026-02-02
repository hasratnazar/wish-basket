
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductCard from './ProductCard';
import { Product } from '../../sanity/types/product';

// Mock the sub-components
jest.mock('../shared/Gallery', () => {
  return ({ images, altText }: { images?: any[]; altText?: string }) => (
    <div data-testid="mock-gallery">
      {images && images.length > 0 ? `Image: ${images[0].asset.url}` : 'No Image'}
    </div>
  );
});

jest.mock('../shared/Info', () => {
  return ({ name, description, price }: { name: string; description?: string; price: number }) => (
    <div data-testid="mock-info">
      <h3>{name}</h3>
      {description && <p>{description}</p>}
      <p>${price.toFixed(2)}</p>
    </div>
  );
});

jest.mock('../shared/ImpactCard', () => {
  return ({ message }: { message?: string }) =>
    message ? <div data-testid="mock-impact-card">{message}</div> : null;
});

describe('ProductCard', () => {
  const mockProduct: Product = {
    _id: '123',
    name: 'Test Product',
    slug: 'test-product',
    description: 'This is a test product description.',
    price: 99.99,
    images: [{ asset: { url: 'http://example.com/image.jpg' } }],
    // Add other required properties for the Product type if any
  };

  it('renders correctly with product data', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByTestId('mock-gallery')).toBeInTheDocument();
    expect(screen.getByText(/Image: http:\/\/example.com\/image.jpg/i)).toBeInTheDocument();

    expect(screen.getByTestId('mock-info')).toBeInTheDocument();
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('This is a test product description.')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });

  it('renders ImpactCard if impact message is present', () => {
    const ecoFriendlyProduct = {
      ...mockProduct,
      description: 'An eco-friendly test product.',
    };
    render(<ProductCard product={ecoFriendlyProduct} />);
    expect(screen.getByTestId('mock-impact-card')).toBeInTheDocument();
    expect(screen.getByText(/positive environmental impact/i)).toBeInTheDocument();
  });

  it('does not render ImpactCard if no impact message', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.queryByTestId('mock-impact-card')).not.toBeInTheDocument();
  });

  it('renders correctly when product has no images', () => {
    const productWithoutImage = { ...mockProduct, images: [] };
    render(<ProductCard product={productWithoutImage} />);
    expect(screen.getByTestId('mock-gallery')).toBeInTheDocument();
    expect(screen.getByText('No Image')).toBeInTheDocument();
  });

  it('renders correctly when product has no description', () => {
    const productWithoutDescription = { ...mockProduct, description: undefined };
    render(<ProductCard product={productWithoutDescription} />);
    expect(screen.getByTestId('mock-info')).toBeInTheDocument();
    expect(screen.queryByText('This is a test product description.')).not.toBeInTheDocument();
  });
});
