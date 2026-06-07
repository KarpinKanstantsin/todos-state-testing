import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '@/shared/config';

type AppLayoutProps = {
  children: ReactNode;
};

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'font-semibold text-blue-600' : 'text-gray-600 hover:text-gray-900';

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <NavLink to={ROUTES.home} className="text-lg font-bold">
            Todo State Lab
          </NavLink>
          <nav className="flex gap-4 text-sm">
            <NavLink to={ROUTES.jotai} className={navLinkClassName}>
              Jotai
            </NavLink>
            <NavLink to={ROUTES.zustand} className={navLinkClassName}>
              Zustand
            </NavLink>
            <NavLink to={ROUTES.mobx} className={navLinkClassName}>
              MobX
            </NavLink>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-4 py-8">{children}</div>
    </div>
  );
}
