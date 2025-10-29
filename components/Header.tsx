import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../contexts';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <header className="bg-surface dark:bg-dark-surface p-4 flex items-center shadow-sm sticky top-0 z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="mr-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label={t('common.back')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-on-surface dark:text-dark-on-surface" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      <h1 className="text-xl font-bold text-on-surface dark:text-dark-on-surface">{title}</h1>
    </header>
  );
};

export default Header;
