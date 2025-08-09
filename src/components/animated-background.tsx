'use client';

import { useEffect, useState } from 'react';

function getRandomArbitrary(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

const Blob = () => {
    const [style, setStyle] = useState({});

    useEffect(() => {
        const interval = setInterval(() => {
            setStyle({
                '--tw-translate-x': `${getRandomArbitrary(-200, 200)}px`,
                '--tw-translate-y': `${getRandomArbitrary(-200, 200)}px`,
                '--tw-scale-x': `${getRandomArbitrary(1, 1.5)}`,
            });
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    return <div className="absolute w-72 h-72 rounded-full mix-blend-lighten filter blur-3xl opacity-70 animate-blob" style={style as React.CSSProperties}></div>
}


export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-black">
      <div className="absolute top-0 -left-4 bg-primary/30"><Blob/></div>
      <div className="absolute top-0 -right-4 bg-secondary/30 [animation-delay:2s]"><Blob/></div>
      <div className="absolute -bottom-8 left-20 bg-accent/30 [animation-delay:4s]"><Blob/></div>
      <div className="absolute -bottom-8 right-20 bg-[hsl(235,59%,26%)]/30 [animation-delay:6s]"><Blob/></div>
    </div>
  );
}
