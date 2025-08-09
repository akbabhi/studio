'use client';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-black">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/30 rounded-full mix-blend-lighten filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary/30 rounded-full mix-blend-lighten filter blur-3xl opacity-70 animate-blob [animation-delay:2s]"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent/30 rounded-full mix-blend-lighten filter blur-3xl opacity-70 animate-blob [animation-delay:4s]"></div>
      <div className="absolute -bottom-8 right-20 w-72 h-72 bg-[hsl(235,59%,26%)]/30 rounded-full mix-blend-lighten filter blur-3xl opacity-70 animate-blob [animation-delay:6s]"></div>
    </div>
  );
}
