import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SmartImage({ src, alt, className, loading = 'lazy' }: SmartImageProps) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error) {
    return (
      <div className={`absolute inset-0 flex flex-col items-center justify-center bg-graphite ${className ?? ''}`}>
        <ImageOff size={32} className="text-silver/40 mb-2" />
        <span className="text-xs text-silver/50 text-center px-4">{alt}</span>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div className={`absolute inset-0 bg-graphite animate-pulse ${className ?? ''}`} />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onError={() => setError(true)}
        onLoad={() => setLoaded(true)}
        className={`${className ?? ''} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
      />
    </>
  );
}
