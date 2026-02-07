import type { ReactNode } from 'react';

export interface Subject {
  id: string;
  name: string;
  description: string;
  // FIX: Replaced JSX.Element with ReactNode and added the necessary import to fix "Cannot find namespace 'JSX'" error.
  icon: ReactNode;
}
