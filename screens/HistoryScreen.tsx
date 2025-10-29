import React from 'react';
import type { Transaction } from '../types';
import { MOCK_HISTORY } from '../constants';
import { useI18n } from '../contexts';

const HistoryItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => (
  <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-sm p-4 mb-3 flex justify-between items-center">
    <div>
      <h3 className="font-bold text-on-surface dark:text-dark-on-surface">{transaction.stationName}</h3>
      <p className="text-sm text-secondary dark:text-dark-secondary">{transaction.date} at {transaction.time}</p>
    </div>
    <div className="text-right">
      <p className="font-bold text-lg text-primary dark:text-dark-primary">${transaction.cost.toFixed(2)}</p>
    </div>
  </div>
);


const HistoryScreen = () => {
  const { t } = useI18n();

  return (
    <div className="p-4">
      {MOCK_HISTORY.length > 0 ? (
        <div>
          {MOCK_HISTORY.map(transaction => (
            <HistoryItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-secondary dark:text-dark-secondary">{t('history.noHistory')}</p>
        </div>
      )}
    </div>
  );
};

export default HistoryScreen;