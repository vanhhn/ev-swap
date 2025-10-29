import React, { useState } from 'react';
import type { WalletTransaction } from '../types';
import { MOCK_WALLET_TRANSACTIONS } from '../constants';
import { useI18n } from '../contexts';
import Modal from '../components/Modal';

const WalletTransactionItem: React.FC<{ transaction: WalletTransaction }> = ({ transaction }) => {
  const { t } = useI18n();
  const typeText = {
    'Top Up': t('wallet.topUp'),
    'Withdraw': t('wallet.withdraw'),
    'Payment': t('home.payment'),
  }[transaction.type];

  return (
    <li className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
      <div>
        <p className="font-semibold text-on-surface dark:text-dark-on-surface">{typeText}</p>
        <p className="text-sm text-secondary dark:text-dark-secondary">{transaction.date}</p>
      </div>
      <p className={`font-bold text-lg ${transaction.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
        {transaction.amount > 0 ? '+' : ''}${transaction.amount.toFixed(2)}
      </p>
    </li>
  );
};

const WalletScreen = () => {
  const currentBalance = MOCK_WALLET_TRANSACTIONS.reduce((acc, t) => acc + t.amount, 0);
  const { t } = useI18n();
  const [modalType, setModalType] = useState<'topup' | 'withdraw' | null>(null);
  const [amount, setAmount] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleTransaction = () => {
    if (!amount || isNaN(parseFloat(amount))) return;
    setShowSuccess(true);
    setTimeout(() => {
        setModalType(null);
        setShowSuccess(false);
        setAmount('');
    }, 2000);
  };
  
  const handleCloseModal = () => {
    setModalType(null);
    setAmount('');
    setShowSuccess(false);
  }

  const quickAmounts = [10, 20, 50];

  return (
    <div className="p-4 space-y-6">
      <div className="bg-primary dark:bg-dark-surface rounded-xl shadow-lg p-6 text-center">
        <p className="text-sm opacity-80 mb-2 text-white dark:text-dark-secondary">{t('wallet.currentBalance')}</p>
        <h2 className="text-5xl font-bold text-white dark:text-dark-on-surface">${currentBalance.toFixed(2)}</h2>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => setModalType('topup')} className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-colors">
            {t('wallet.topUp')}
        </button>
        <button onClick={() => setModalType('withdraw')} className="w-full bg-secondary dark:bg-dark-secondary text-white dark:text-dark-on-surface font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            {t('wallet.withdraw')}
        </button>
      </div>

      <div>
        <h3 className="text-lg font-bold mb-2 text-on-surface dark:text-dark-on-surface">{t('wallet.recentActivity')}</h3>
        <ul className="bg-surface dark:bg-dark-surface rounded-lg p-4 shadow-sm">
          {MOCK_WALLET_TRANSACTIONS.map(transaction => (
            <WalletTransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </ul>
      </div>

      <Modal isOpen={modalType !== null} onClose={handleCloseModal} title={modalType === 'topup' ? t('modals.topup.title') : t('modals.withdraw.title')}>
        {showSuccess ? (
          <div className="text-center p-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-semibold text-on-surface dark:text-dark-on-surface">{t('modals.common.success')}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-secondary dark:text-dark-secondary mb-2">{t('modals.common.amount')}</label>
              <input 
                id="amount"
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00" 
                className="w-full px-4 py-3 bg-gray-100 dark:bg-dark-background border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-dark-primary text-on-surface dark:text-dark-on-surface"
              />
            </div>
            {modalType === 'topup' && (
              <div className="flex space-x-2">
                {quickAmounts.map(qAmount => (
                  <button key={qAmount} onClick={() => setAmount(String(qAmount))} className="flex-1 py-2 px-3 bg-primary-light dark:bg-dark-primary-light text-primary dark:text-dark-primary font-semibold rounded-md text-sm">${qAmount}</button>
                ))}
              </div>
            )}
            <div className="flex justify-end space-x-4 pt-4">
                <button onClick={handleCloseModal} className="px-6 py-2 rounded-lg bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 font-semibold">{t('common.cancel')}</button>
                <button onClick={handleTransaction} className="px-6 py-2 rounded-lg bg-primary dark:bg-dark-primary text-white dark:text-black font-semibold">{t('common.confirm')}</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default WalletScreen;
