'use client';

import React, { useState } from 'react';
import Loader from './Loader';
import CustomCursor from './CustomCursor';
import Background3D from './Background3D';
import LenisProvider from './LenisProvider';

export default function RootClientShell({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  return (
    <LenisProvider>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <CustomCursor />
        <Background3D />
        <div className="noise-bg" />
        {children}
      </div>
    </LenisProvider>
  );
}
