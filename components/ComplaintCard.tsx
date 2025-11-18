
import React from 'react';
import { Complaint, ComplaintType, Priority } from '../types';
import { GarbageIcon, PotholeIcon, StreetlightIcon } from './icons';

interface ComplaintCardProps {
  complaint: Complaint;
}

const ComplaintIcon: React.FC<{ type: ComplaintType }> = ({ type }) => {
    const iconClasses = "w-8 h-8";
    switch (type) {
        case ComplaintType.POTHOLE:
            return <PotholeIcon className={iconClasses} />;
        case ComplaintType.GARBAGE:
            return <GarbageIcon className={iconClasses} />;
        case ComplaintType.STREETLIGHT:
            return <StreetlightIcon className={iconClasses} />;
        default:
            return null;
    }
};

const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
    const baseClasses = "px-3 py-1 text-xs font-bold rounded-full text-white";
    const colorClasses = {
        [Priority.HIGH]: "bg-red-500",
        [Priority.MEDIUM]: "bg-yellow-500",
        [Priority.LOW]: "bg-green-500",
    };
    return <span className={`${baseClasses} ${colorClasses[priority]}`}>{priority}</span>;
}

export const ComplaintCard: React.FC<ComplaintCardProps> = ({ complaint }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md flex items-start space-x-4 transition-transform hover:scale-[1.02]">
      <div className="flex-shrink-0 w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-300">
        <ComplaintIcon type={complaint.type} />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">{complaint.type}</h3>
          <PriorityBadge priority={complaint.priority} />
        </div>
        <p className="text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">{complaint.description}</p>
        <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">AI Suggested Action:</p>
            <p className="text-sm text-slate-700 dark:text-slate-200">{complaint.suggestedAction}</p>
        </div>
        {complaint.location && (
            <p className="text-xs text-slate-400 mt-2">
                Location: {complaint.location.latitude.toFixed(4)}, {complaint.location.longitude.toFixed(4)}
            </p>
        )}
      </div>
    </div>
  );
};
