
import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  // Optional: Allow overriding default max-width and horizontal padding
  maxWidth?: string; // e.g., 'max-w-screen-lg', 'max-w-screen-xl'
  paddingX?: string; // e.g., 'px-4', 'px-6'
}

const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = 'max-w-screen-xl', // Default max-width (1280px in Tailwind)
  paddingX = 'px-4',            // Default horizontal padding (16px in Tailwind)
}) => {
  return (
    <div className={`mx-auto ${maxWidth} ${paddingX}`}>
      {children}
    </div>
  );
};

export default Container;
