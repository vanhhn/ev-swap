import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EyeIcon, EyeOffIcon } from '../components/icons';
import { useI18n } from '../contexts';

const SignUpScreen: React.FC = () => {
  const { t } = useI18n();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phoneOrCard: '',
    password: '',
    confirmPassword: ''
  });
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const { fullName, phoneOrCard, password, confirmPassword } = formData;

    if (!fullName || !phoneOrCard || !password || !confirmPassword) {
      setError(t('signup.errorFieldsRequired'));
      return;
    }

    if (password !== confirmPassword) {
      setError(t('signup.errorPasswordsMatch'));
      return;
    }

    // Simulate successful sign-up
    alert('Sign-up successful! You can now log in.');
    navigate('/login');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-surface dark:bg-dark-surface">
      <div className="w-full max-w-sm text-center">
        <div className="mx-auto bg-primary-light dark:bg-dark-primary-light rounded-full h-24 w-24 flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary dark:text-dark-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4 6"></path><path d="M12 14 8 20"></path><path d="M12 14V2"></path><path d="M7 2h10"></path><path d="M12 2v2.5"></path><path d="m7 15-4 5"></path><path d="m17 15 4 5"></path></svg>
        </div>
        <h1 className="text-3xl font-bold text-on-surface dark:text-dark-on-surface mb-2">{t('signup.createAccount')}</h1>
        <p className="text-secondary dark:text-dark-secondary mb-8">{t('signup.subtitle')}</p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            placeholder={t('signup.fullName')}
            className="w-full px-4 py-3 bg-surface dark:bg-dark-background border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-dark-primary text-on-surface dark:text-dark-on-surface"
          />
          <input 
            type="text"
            name="phoneOrCard"
            value={formData.phoneOrCard}
            onChange={handleInputChange} 
            placeholder={t('signup.phoneOrCard')} 
            className="w-full px-4 py-3 bg-surface dark:bg-dark-background border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-dark-primary text-on-surface dark:text-dark-on-surface"
          />
          <div className="relative">
            <input 
              type={passwordVisible ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder={t('signup.password')}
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
          <div className="relative">
            <input 
              type={confirmPasswordVisible ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder={t('signup.confirmPassword')}
              className="w-full px-4 py-3 bg-surface dark:bg-dark-background border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-dark-primary text-on-surface dark:text-dark-on-surface"
            />
            <button 
              type="button" 
              onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
              className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-500 dark:text-gray-400"
            >
              {confirmPasswordVisible ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
            </button>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <button 
            type="submit"
            className="w-full bg-primary dark:bg-dark-primary text-white dark:text-black py-3 rounded-lg font-semibold hover:bg-primary-dark dark:hover:bg-dark-primary-dark transition-colors"
          >
            {t('signup.signUpButton')}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-secondary dark:text-dark-secondary">
            {t('signup.alreadyHaveAccount')} <button onClick={() => navigate('/login')} className="font-semibold text-primary dark:text-dark-primary hover:underline">{t('signup.signIn')}</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpScreen;