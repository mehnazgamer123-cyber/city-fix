
import React from 'react';
import { Complaint } from '../types';
import { ComplaintCard } from './ComplaintCard';

interface ComplaintListProps {
  complaints: Complaint[];
}

export const ComplaintList: React.FC<ComplaintListProps> = ({ complaints }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Filed Complaints</h2>
      {complaints.length === 0 ? (
        <div className="text-center py-10 px-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg">
            <p className="text-slate-500 dark:text-slate-400">No complaints filed yet.</p>
            <p className="text-sm text-slate-400 dark:text-slate-500">Fill out the form to report a new issue.</p>
        </div>
      ) : (
        <div className="space-y-4 max-h-[400px] lg:max-h-none overflow-y-auto pr-2">
          {complaints.map((complaint) => (
            <ComplaintCard key={complaint.id} complaint={complaint} />
          ))}
        </div>
      )}
    </div>
  );
};
