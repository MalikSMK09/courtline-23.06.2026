import { useState } from 'react';
import { ShimmerBlock } from './SkeletonShimmer';

/**
 * Image with motion shimmer skeleton until loaded, then fade-in.
 *
 * @param {number} shimmerDuration  Shimmer sweep duration in seconds (default 1.5)
 */
export default function LoadingImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  skeletonClassName = '',
  shimmerDuration = 1.5,
  loading = 'lazy',
  bare = false,
  ...rest
}) {
  const [status, setStatus] = useState('loading');
  const variant = skeletonClassName.includes('on-dark') ? 'dark' : 'default';

  if (bare) {
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={className}
        {...rest}
      />
    );
  }

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {status === 'loading' && (
        <ShimmerBlock
          shimmerDuration={shimmerDuration}
          variant={variant}
          className={`absolute inset-0 rounded-none ${skeletonClassName}`}
        />
      )}
      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 px-4 text-center text-xs text-gray-400 dark:bg-gray-800 dark:text-gray-500">
          Gambar tidak tersedia
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`${className} transition-opacity duration-500 ease-out ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
}
