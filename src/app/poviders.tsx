'use client'; // <-- ЭТО КЛИЕНТСКИЙ КОМПОНЕНТ

import { Provider } from 'react-redux';
import { setupStore } from '@/shared/store/store';

// Создаем стор ОДИН РАЗ
const store = setupStore();

export function Providers({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
