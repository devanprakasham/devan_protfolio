'use client';

import React, { useState } from 'react';
import Loader from './Loader';
import CustomCursor from './CustomCursor';
import LenisProvider from './LenisProvider';

export default function RootClientShell({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  return (
    <LenisProvider>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <CustomCursor />
        <div className="noise-bg" />
        {children}
      </div>
    </LenisProvider>
  );
}

