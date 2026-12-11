import React, { useEffect, useRef, useState } from 'react';

const Reveal = ({ as = 'div', children, className = '' }) => {
  const elementRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(element);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const Element = as;
  return (
    <Element ref={elementRef} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </Element>
  );
};

export default Reveal;
