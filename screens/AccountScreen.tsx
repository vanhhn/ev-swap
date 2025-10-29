import React from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { ChevronRightIcon } from '../components/icons';
import { useTheme, useI18n } from '../contexts';
import ToggleSwitch from '../components/ToggleSwitch';


interface AccountScreenContext {
  onLogout: () => void;
}

const AccountListItem: React.FC<{label: string, onClick?: () => void}> = ({ label, onClick }) => (
    <button onClick={onClick} className="flex justify-between items-center w-full text-left py-4 px-2 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
        <span className="text-on-surface dark:text-dark-on-surface">{label}</span>
        <ChevronRightIcon className="text-gray-400 dark:text-gray-500" size={20} />
    </button>
);

const AccountScreen = () => {
  const { onLogout } = useOutletContext<AccountScreenContext>();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage, t } = useI18n();

  return (
    <div className="flex flex-col">
      <div className="p-6 bg-surface dark:bg-dark-surface border-b border-gray-200 dark:border-gray-700 flex items-center space-x-4">
        <img
          src="https://i.pravatar.cc/100?u=johndoe"
          alt="User Avatar"
          className="w-20 h-20 rounded-full object-cover"
        />
        <div>
          <h2 className="text-2xl font-bold text-on-surface dark:text-dark-on-surface">John Doe</h2>
          <p className="text-secondary dark:text-dark-secondary">johndoe@example.com</p>
        </div>
      </div>
      
      <div className="px-4">
        <div className="mt-2">
            <AccountListItem label={t('account.personalInfo')} onClick={() => navigate('/account/personal-info')} />
            <AccountListItem label={t('account.settings')} onClick={() => navigate('/account/settings')} />
            <AccountListItem label={t('account.helpCenter')} onClick={() => navigate('/support')} />
        </div>

        {/* Theme and Language Settings */}
        <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-sm p-4 mt-6">
            <h3 className="font-bold text-on-surface dark:text-dark-on-surface mb-4">{t('account.preferences')}</h3>
            <div className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700">
                <span className="text-on-surface dark:text-dark-on-surface">{t('account.darkMode')}</span>
                <ToggleSwitch isOn={theme === 'dark'} handleToggle={toggleTheme} />
            </div>
            <div className="flex justify-between items-center py-3">
                <span className="text-on-surface dark:text-dark-on-surface">{t('account.language')}</span>
                <div className="flex space-x-2">
                    <button onClick={() => changeLanguage('en')} className={`px-3 py-1 text-sm rounded-full transition-colors ${language === 'en' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-600 dark:text-dark-on-surface'}`}>
                        {t('account.english')}
                    </button>
                    <button onClick={() => changeLanguage('vi')} className={`px-3 py-1 text-sm rounded-full transition-colors ${language === 'vi' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-600 dark:text-dark-on-surface'}`}>
                        {t('account.vietnamese')}
                    </button>
                </div>
            </div>
        </div>
      </div>

      <div className="p-6 mt-4">
        <button 
          onClick={onLogout}
          className="w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors"
        >
          {t('account.logout')}
        </button>
      </div>
    </div>
  );
};

export default AccountScreen;
