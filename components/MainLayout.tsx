
import React from 'react';
import { NavLink, Outlet, useOutletContext } from 'react-router-dom';
import { HomeIcon, MapMarkerIcon, WalletIcon, AccountIcon } from './icons';
import { useI18n } from '../contexts';

const MainLayout: React.FC = () => {
  const { t } = useI18n();
  const outletContext = useOutletContext(); // Pass context through

  const navItems = [
    { path: '/', label: t('nav.home'), icon: HomeIcon },
    { path: '/map', label: t('nav.map'), icon: MapMarkerIcon },
    { path: '/wallet', label: t('nav.wallet'), icon: WalletIcon },
    { path: '/account', label: t('nav.account'), icon: AccountIcon },
  ];

  return (
    <div className="flex flex-col h-screen bg-background dark:bg-dark-background text-on-surface dark:text-dark-on-surface">
      <main className="flex-1 overflow-y-auto">
        <Outlet context={outletContext} />
      </main>
      <nav className="bg-surface dark:bg-dark-surface border-t border-gray-200 dark:border-gray-700 shadow-lg">
        <div className="flex justify-around max-w-md mx-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-full pt-2 pb-1 text-sm ${
                  isActive ? 'text-primary dark:text-dark-primary' : 'text-gray-500 dark:text-gray-400'
                }`
              }
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default MainLayout;
