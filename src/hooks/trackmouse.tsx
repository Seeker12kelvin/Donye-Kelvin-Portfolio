import React, { JSX, useEffect, useState } from 'react';

type MouseType = { x: number | null, y: number | null }

const useMousePosition = (): JSX.Element => {
  const [mousePosition, setMousePosition] = useState<MouseType | any>({ x: null, y: null });

  useEffect(() => {
    const updateMousePosition = (ev: any) => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return mousePosition;
};

export default useMousePosition;