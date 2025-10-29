import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../contexts';

const BatteryIndicator = ({ percentage }: { percentage: number }) => {
  const circumference = 2 * Math.PI * 52; // 2 * pi * radius
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-40 h-40">
      <svg className="w-full h-full" viewBox="0 0 120 120">
        <circle
          className="text-gray-200 dark:text-gray-700"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r="52"
          cx="60"
          cy="60"
        />
        <circle
          className="text-primary dark:text-dark-primary"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r="52"
          cx="60"
          cy="60"
          strokeLinecap="round"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset,
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%',
            transition: 'stroke-dashoffset 0.5s ease-in-out'
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-on-surface dark:text-dark-on-surface">{percentage}%</span>
      </div>
    </div>
  );
};

const QuickActionButton: React.FC<{label: string, onClick: () => void, icon: React.ReactNode}> = ({ label, onClick, icon }) => (
    <button onClick={onClick} className="flex flex-col items-center justify-center p-4 bg-surface dark:bg-dark-surface rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="h-12 w-12 bg-primary-light dark:bg-dark-primary-light rounded-full mb-2 flex items-center justify-center text-primary dark:text-dark-primary">
          {icon}
        </div>
        <span className="text-sm font-medium text-secondary dark:text-dark-secondary">{label}</span>
    </button>
);


const HomeScreen = () => {
    const navigate = useNavigate();
    const { t } = useI18n();

    const actions = [
      { label: t('home.findStation'), onClick: () => navigate('/map'), icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
      { label: t('home.history'), onClick: () => navigate('/history'), icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
      { label: t('home.payment'), onClick: () => navigate('/wallet'), icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg> },
      { label: t('home.support'), onClick: () => navigate('/support'), icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    ];

    return (
        <div className="p-4 space-y-6">
            <div className="bg-surface dark:bg-dark-surface rounded-xl shadow-lg p-6 text-center">
                <div className="flex justify-center mb-4">
                    <BatteryIndicator percentage={85} />
                </div>
                <p className="text-secondary dark:text-dark-secondary text-lg mb-4">{t('home.remainingRange', { range: 72 })}</p>
                <button onClick={() => navigate('/map')} className="w-full bg-primary dark:bg-dark-primary text-white dark:text-black font-bold py-4 px-4 rounded-lg hover:bg-primary-dark dark:hover:bg-dark-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-colors">
                    {t('home.swapButton')}
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {actions.map(action => (
                    <QuickActionButton key={action.label} label={action.label} onClick={action.onClick} icon={action.icon} />
                ))}
            </div>
        </div>
    );
};

export default HomeScreen;
