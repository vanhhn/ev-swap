import React, { useState } from 'react';
import Header from '../components/Header';
import { useI18n } from '../contexts';

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="flex justify-between items-center py-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
        <span className="text-secondary dark:text-dark-secondary">{label}</span>
        <span className="font-medium text-on-surface dark:text-dark-on-surface">{value}</span>
    </div>
);

const InputRow: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; inputType?: string; }> = ({ label, value, onChange, inputType = 'text' }) => (
    <div className="py-2">
        <label className="block text-sm font-medium text-secondary dark:text-dark-secondary mb-1">{label}</label>
        <input 
            type={inputType}
            value={value}
            onChange={onChange}
            className="w-full px-3 py-2 bg-gray-100 dark:bg-dark-background border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-dark-primary text-on-surface dark:text-dark-on-surface"
        />
    </div>
);


const PersonalInfoScreen: React.FC = () => {
    const { t } = useI18n();
    const [isEditing, setIsEditing] = useState(false);
    
    const [userInfo, setUserInfo] = useState({
        name: 'John Doe',
        email: 'johndoe@example.com',
        phone: '+1 234 567 890',
    });
    
    const [originalUserInfo, setOriginalUserInfo] = useState(userInfo);

    const handleEdit = () => {
        setOriginalUserInfo(userInfo);
        setIsEditing(true);
    };

    const handleSave = () => {
        setIsEditing(false);
    };

    const handleCancel = () => {
        setUserInfo(originalUserInfo);
        setIsEditing(false);
    };

    const handleInputChange = (field: keyof typeof userInfo) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserInfo({ ...userInfo, [field]: e.target.value });
    };

    return (
        <div className="flex flex-col h-screen bg-background dark:bg-dark-background">
            <Header title={t('personalInfo.title')} />
            <main className="flex-1 overflow-y-auto p-4">
                <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-sm p-4">
                     {isEditing ? (
                        <div className="space-y-4">
                            <InputRow label={t('personalInfo.name')} value={userInfo.name} onChange={handleInputChange('name')} />
                            <InputRow label={t('personalInfo.email')} value={userInfo.email} onChange={handleInputChange('email')} inputType="email"/>
                            <InputRow label={t('personalInfo.phone')} value={userInfo.phone} onChange={handleInputChange('phone')} inputType="tel"/>
                        </div>
                    ) : (
                        <>
                            <InfoRow label={t('personalInfo.name')} value={userInfo.name} />
                            <InfoRow label={t('personalInfo.email')} value={userInfo.email} />
                            <InfoRow label={t('personalInfo.phone')} value={userInfo.phone} />
                            <InfoRow label={t('personalInfo.memberSince')} value="Oct 2023" />
                        </>
                    )}
                </div>
                <div className="p-4 mt-4">
                    {isEditing ? (
                        <div className="flex space-x-4">
                            <button onClick={handleCancel} className="w-full bg-gray-200 dark:bg-gray-600 text-on-surface dark:text-dark-on-surface font-bold py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                                {t('common.cancel')}
                            </button>
                            <button onClick={handleSave} className="w-full bg-primary dark:bg-dark-primary text-white dark:text-black font-bold py-3 rounded-lg hover:bg-primary-dark dark:hover:bg-dark-primary-dark transition-colors">
                                {t('personalInfo.saveButton')}
                            </button>
                        </div>
                    ) : (
                        <button onClick={handleEdit} className="w-full bg-primary dark:bg-dark-primary text-white dark:text-black font-bold py-3 rounded-lg hover:bg-primary-dark dark:hover:bg-dark-primary-dark transition-colors">
                            {t('personalInfo.editButton')}
                        </button>
                    )}
                </div>
            </main>
        </div>
    );
};

export default PersonalInfoScreen;