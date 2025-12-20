'use client';

import { SessionProvider } from 'next-auth/react';
import { Provider } from 'react-redux';
import { setupStore } from '../store/store';

const store = setupStore();

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <Provider store={store}>{children}</Provider>
    </SessionProvider>
  );
};
