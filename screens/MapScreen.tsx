import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_STATIONS } from '../constants';
import type { Station } from '../types';
import { useI18n } from '../contexts';

const StationCard: React.FC<{ station: Station, onSelect: (id: string) => void }> = ({ station, onSelect }) => {
    
    return (
        <div onClick={() => onSelect(station.id)} className="bg-surface dark:bg-dark-surface rounded-lg shadow-sm p-4 mb-3 flex justify-between items-center cursor-pointer hover:shadow-md transition-shadow">
            <div>
                <h3 className="font-bold text-on-surface dark:text-dark-on-surface">{station.name}</h3>
                <p className="text-sm text-secondary dark:text-dark-secondary">{station.address}</p>
                <p className="text-sm text-secondary dark:text-dark-secondary">{station.distance.toFixed(1)} km away</p>
            </div>
            <div className="text-right">
                <p className="font-bold text-lg text-primary dark:text-dark-primary">{station.availableBatteries}/{station.totalSlots}</p>
                <p className="text-xs text-secondary dark:text-dark-secondary">Available</p>
            </div>
        </div>
    );
};


const MapScreen = () => {
    const navigate = useNavigate();
    const { t } = useI18n();

    const handleSelectStation = (id: string) => {
        navigate(`/station/${id}`);
    };

    const stationPositions = [
        { top: '30%', left: '25%' },
        { top: '50%', left: '60%' },
        { top: '65%', left: '15%' },
        { top: '20%', left: '80%' },
    ];

    return (
        <div className="flex flex-col h-full">
            <div className="relative h-1/2 bg-gray-300 dark:bg-gray-700">
                <img src="https://i.imgur.com/AlC20bM.png" alt="Map of stations" className="w-full h-full object-cover" />
                 {MOCK_STATIONS.map((station, index) => {
                    const pos = stationPositions[index % stationPositions.length];
                    return (
                        <div key={station.id} className="absolute" style={{ top: pos.top, left: pos.left }}>
                            <button onClick={() => handleSelectStation(station.id)} className="flex flex-col items-center transform -translate-x-1/2 -translate-y-1/2 group" aria-label={`Go to ${station.name}`}>
                                <div className="p-2 bg-primary rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
                                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="m12 14 4 6"></path><path d="M12 14 8 20"></path><path d="M12 14V2"></path><path d="M7 2h10"></path><path d="M12 2v2.5"></path><path d="m7 15-4 5"></path><path d="m17 15 4 5"></path></svg>
                                </div>
                                <div className="mt-2 px-2 py-0.5 bg-surface dark:bg-dark-surface rounded-md shadow text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">{station.name}</div>
                            </button>
                        </div>
                    )
                })}
            </div>
            <div className="flex-1 p-4 overflow-y-auto">
                <h2 className="text-xl font-bold mb-4 text-on-surface dark:text-dark-on-surface">{t('map.nearbyStations')}</h2>
                <div>
                    {MOCK_STATIONS.map(station => (
                        <StationCard key={station.id} station={station} onSelect={handleSelectStation} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MapScreen;
