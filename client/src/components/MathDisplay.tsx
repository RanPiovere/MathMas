import { useEffect, useRef } from 'react';
import katex from 'katex';

interface MathDisplayProps {
  latex: string;
  block?: boolean;
  className?: string;
}

export function MathDisplay({ latex, block = false, className = '' }: MathDisplayProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && latex) {
      try {
        katex.render(latex, containerRef.current, {
          displayMode: block,
          throwOnError: false,
          trust: true,
        });
      } catch (error) {
        console.error('KaTeX render error:', error);
      }
    }
  }, [latex, block]);

  return (
    <div 
      ref={containerRef} 
      className={`font-mono ${block ? 'my-4' : 'inline-block'} ${className}`}
      data-testid={`math-display-${block ? 'block' : 'inline'}`}
    />
  );
}
