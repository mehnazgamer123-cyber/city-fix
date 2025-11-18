
import React from 'react';
import { Complaint, ComplaintType, Priority } from '../types';
import { MapPinIcon } from './icons';

interface MapViewProps {
  complaints: Complaint[];
}

const getPinColor = (priority: Priority) => {
    switch (priority) {
        case Priority.HIGH:
            return 'text-red-500';
        case Priority.MEDIUM:
            return 'text-yellow-500';
        case Priority.LOW:
            return 'text-green-500';
        default:
            return 'text-slate-500';
    }
}

// Simple hash function to get a pseudo-random but stable position for a given ID
const pseudoRandomPosition = (id: string) => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
        const char = id.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    const x = Math.abs(hash % 90) + 5; // 5% to 95% for X
    const y = Math.abs((hash / id.length) % 90) + 5; // 5% to 95% for Y
    return { top: `${y}%`, left: `${x}%` };
};

export const MapView: React.FC<MapViewProps> = ({ complaints }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg h-full">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Complaint Map</h2>
      <div className="relative w-full h-[400px] lg:h-full min-h-[300px] bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden">
        {/* Placeholder map background */}
        <img src="https://picsum.photos/seed/citymap/1200/800" alt="City map placeholder" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        
        {complaints.map(complaint => {
            const position = pseudoRandomPosition(complaint.id);
            return (
                <div key={complaint.id} className="absolute transform -translate-x-1/2 -translate-y-full" style={position}>
                    <div className="relative group">
                        <MapPinIcon className={`w-8 h-8 drop-shadow-lg ${getPinColor(complaint.priority)}`} />
                        <div className="absolute bottom-full mb-2 w-48 bg-slate-900 text-white text-xs rounded py-2 px-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none transform -translate-x-1/2 left-1/2">
                            <h4 className='font-bold'>{complaint.type}</h4>
                            <p className='line-clamp-2'>{complaint.description}</p>
                            <div className="absolute text-slate-900 h-2 w-2 left-1/2 -translate-x-1/2 top-full transform rotate-45 bg-slate-900"></div>
                        </div>
                    </div>
                </div>
            );
        })}
      </div>
    </div>
  );
};
