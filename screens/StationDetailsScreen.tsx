import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_STATIONS } from '../constants';
import { useI18n } from '../contexts';
import type { Station } from '../types';
import Modal from '../components/Modal';

const StationDetailsScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useI18n();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReserved, setIsReserved] = useState(false);

  const station: Station | undefined = MOCK_STATIONS.find(s => s.id === id);

  const handleOpenModal = () => {
    setIsReserved(false);
    setIsModalOpen(true);
  }

  const handleReserve = () => {
    setIsReserved(true);
    setTimeout(() => {
        setIsModalOpen(false);
    }, 2000); 
  };

  if (!station) {
    return (
      <div className="p-4 text-center">
        <p className="text-secondary dark:text-dark-secondary">{t('station.notFound', { id: id })}</p>
        <button onClick={() => navigate(-1)} className="mt-4 px-4 py-2 bg-primary dark:bg-dark-primary text-white dark:text-black rounded hover:bg-primary-dark dark:hover:bg-dark-primary-dark transition-colors">
          {t('common.back')}
        </button>
      </div>
    );
  }

  const batteryPercentage = (station.availableBatteries / station.totalSlots) * 100;

  return (
    <>
    <div className="flex flex-col h-full bg-background dark:bg-dark-background">
      <div className="relative h-64 bg-gray-300 dark:bg-gray-700">
        <img src="https://i.imgur.com/o5QfCqI.png" alt={`Map of ${station.name}`} className="w-full h-full object-cover" />
        <button 
          onClick={() => navigate(-1)} 
          className="absolute top-4 left-4 bg-surface dark:bg-dark-surface p-2 rounded-full shadow-lg"
          aria-label={t('common.back')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-on-surface dark:text-dark-on-surface" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      </div>
      <div className="flex-1 p-4 -mt-16">
        <div className="bg-surface dark:bg-dark-surface rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-bold text-on-surface dark:text-dark-on-surface">{station.name}</h1>
                    <p className="text-secondary dark:text-dark-secondary mt-1">{station.address}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                    <p className="font-bold text-lg text-primary dark:text-dark-primary">{station.availableBatteries}/{station.totalSlots}</p>
                    <p className="text-xs text-secondary dark:text-dark-secondary">{t('station.available')}</p>
                </div>
            </div>
          
            <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="flex items-center justify-between">
                    <span className="text-secondary dark:text-dark-secondary">{t('station.batteryLevel')}</span>
                    <span className="font-bold text-on-surface dark:text-dark-on-surface">{batteryPercentage.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mt-2">
                    <div className="bg-primary dark:bg-dark-primary h-2.5 rounded-full" style={{ width: `${batteryPercentage}%` }}></div>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <span className="text-secondary dark:text-dark-secondary">{t('station.distance')}</span>
                <span className="font-bold text-on-surface dark:text-dark-on-surface">{station.distance.toFixed(1)} km</span>
            </div>

            <button onClick={handleOpenModal} className="mt-8 w-full bg-primary dark:bg-dark-primary text-white dark:text-black font-bold py-4 px-4 rounded-lg hover:bg-primary-dark dark:hover:bg-dark-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-colors">
                {t('station.reserveButton')}
            </button>
        </div>
      </div>
    </div>
    <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('modals.reserve.title')}>
        {isReserved ? (
            <div className="text-center p-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-semibold text-on-surface dark:text-dark-on-surface">{t('modals.reserve.success')}</p>
            </div>
        ) : (
            <div>
                <p className="mb-6 text-secondary dark:text-dark-secondary">{t('modals.reserve.body', { station: station.name })}</p>
                <div className="flex justify-end space-x-4">
                    <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 rounded-lg bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 font-semibold">{t('common.cancel')}</button>
                    <button onClick={handleReserve} className="px-6 py-2 rounded-lg bg-primary dark:bg-dark-primary text-white dark:text-black font-semibold">{t('common.confirm')}</button>
                </div>
            </div>
        )}
    </Modal>
    </>
  );
};

export default StationDetailsScreen;
