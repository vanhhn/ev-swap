import React from 'react';
import Header from '../components/Header';
import AccordionItem from '../components/Accordion';
import { useI18n } from '../contexts';

const HelpScreen: React.FC = () => {
    const { t } = useI18n();

    return (
        <div className="flex flex-col h-screen bg-background dark:bg-dark-background">
            <Header title={t('help.title')} />
            <main className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-sm p-4">
                    <h2 className="text-lg font-bold mb-2 text-on-surface dark:text-dark-on-surface">{t('help.faq')}</h2>
                    <AccordionItem title={t('help.q1.title')}>
                        <p>{t('help.q1.answer')}</p>
                    </AccordionItem>
                    <AccordionItem title={t('help.q2.title')}>
                        <p>{t('help.q2.answer')}</p>
                    </AccordionItem>
                    <AccordionItem title={t('help.q3.title')}>
                        <p>{t('help.q3.answer')}</p>
                    </AccordionItem>
                </div>

                <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-sm p-4">
                    <h2 className="text-lg font-bold mb-2 text-on-surface dark:text-dark-on-surface">{t('help.contact.title')}</h2>
                    <div className="space-y-2">
                        <p className="text-secondary dark:text-dark-secondary">{t('help.contact.phone')}: <a href="tel:123-456-7890" className="text-primary dark:text-dark-primary hover:underline">123-456-7890</a></p>
                        <p className="text-secondary dark:text-dark-secondary">{t('help.contact.email')}: <a href="mailto:support@evswap.com" className="text-primary dark:text-dark-primary hover:underline">support@evswap.com</a></p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default HelpScreen;
