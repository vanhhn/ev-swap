import React, { useState } from 'react';
import Header from '../components/Header';
import ToggleSwitch from '../components/ToggleSwitch';
import { useI18n } from '../contexts';

const SettingsRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
    <div className="flex justify-between items-center py-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
        <span className="text-on-surface dark:text-dark-on-surface">{label}</span>
        {children}
    </div>
);

const SettingsScreen: React.FC = () => {
    const { t } = useI18n();
    const [promo, setPromo] = useState(true);
    const [reminders, setReminders] = useState(true);
    const [updates, setUpdates] = useState(false);

    return (
        <div className="flex flex-col h-screen bg-background dark:bg-dark-background">
            <Header title={t('account.settings')} />
            <main className="flex-1 overflow-y-auto p-4">
                <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-sm p-4">
                    <h2 className="text-lg font-bold mb-2 text-on-surface dark:text-dark-on-surface">{t('settings.notifications')}</h2>
                    <SettingsRow label={t('settings.promo')}>
                        <ToggleSwitch isOn={promo} handleToggle={() => setPromo(!promo)} />
                    </SettingsRow>
                    <SettingsRow label={t('settings.reminders')}>
                        <ToggleSwitch isOn={reminders} handleToggle={() => setReminders(!reminders)} />
                    </SettingsRow>
                    <SettingsRow label={t('settings.updates')}>
                        <ToggleSwitch isOn={updates} handleToggle={() => setUpdates(!updates)} />
                    </SettingsRow>
                </div>
            </main>
        </div>
    );
};

export default SettingsScreen;
