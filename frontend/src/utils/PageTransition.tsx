import React, { useState, useLayoutEffect, useRef } from 'react';

interface TransitionProps {
  children: React.ReactElement;
  pageKey: string;
}

const PageTransition: React.FC<TransitionProps> = ({ children, pageKey }) => {
  // We keep track of the current UI and the "old" UI during the swap
  const [displayContent, setDisplayContent] = useState<React.ReactElement>(children);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prevContentRef = useRef<React.ReactElement | null>(null);

  useLayoutEffect(() => {
    // If the key changed, we start the transition
    if (pageKey !== displayContent.key) {
      prevContentRef.current = displayContent; // Save the old page
      setIsTransitioning(true);
      setDisplayContent(children); // Set the new page
    }
  }, [pageKey, children, displayContent]);

  const onAnimationEnd = () => {
    setIsTransitioning(false);
    prevContentRef.current = null; // Clean up old page
  };

  return (
    <div className='transition-group'>
      {/* 1. THE OLD PAGE (Fading Out) */}
      {isTransitioning && prevContentRef.current && <div className='page-step fade-out'>{prevContentRef.current}</div>}

      {/* 2. THE NEW PAGE (Fading In) */}
      <div
        key={pageKey}
        className={`page-step ${isTransitioning ? 'fade-in' : ''}`}
        onAnimationEnd={onAnimationEnd}
      >
        {displayContent}
      </div>
    </div>
  );
};

export default PageTransition;
