import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EyeIcon, EyeOffIcon } from '../components/icons';
import { useI18n } from '../contexts';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { t } = useI18n();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-surface dark:bg-dark-surface">
      <div className="w-full text-center">
        <div className="mx-auto bg-primary-light dark:bg-dark-primary-light rounded-full h-24 w-24 flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary dark:text-dark-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4 6"></path><path d="M12 14 8 20"></path><path d="M12 14V2"></path><path d="M7 2h10"></path><path d="M12 2v2.5"></path><path d="m7 15-4 5"></path><path d="m17 15 4 5"></path></svg>
        </div>
        <h1 className="text-3xl font-bold text-on-surface dark:text-dark-on-surface mb-2">{t('login.welcome')}</h1>
        <p className="text-secondary dark:text-dark-secondary mb-8">{t('login.subtitle')}</p>
        
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div>
            <input 
              type="text" 
              placeholder={t('login.phoneOrCard')} 
              className="w-full px-4 py-3 bg-surface dark:bg-dark-background border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-dark-primary text-on-surface dark:text-dark-on-surface"
            />
          </div>
          <div className="relative">
            <input 
              type={passwordVisible ? "text" : "password"} 
              placeholder={t('login.password')}
              className="w-full px-4 py-3 bg-surface dark:bg-dark-background border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-dark-primary text-on-surface dark:text-dark-on-surface"
            />
            <button 
              type="button" 
              onClick={() => setPasswordVisible(!passwordVisible)}
              className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-500 dark:text-gray-400"
            >
              {passwordVisible ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
            </button>
          </div>
          <button 
            type="submit"
            className="w-full bg-primary dark:bg-dark-primary text-white dark:text-black py-3 rounded-lg font-semibold hover:bg-primary-dark dark:hover:bg-dark-primary-dark transition-colors"
          >
            {t('login.loginButton')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <a href="#" className="text-sm text-primary dark:text-dark-primary hover:underline">{t('login.forgotPassword')}</a>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-secondary dark:text-dark-secondary">
            {t('login.noAccount')} <button onClick={() => navigate('/signup')} className="font-semibold text-primary dark:text-dark-primary hover:underline">{t('login.signUp')}</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;