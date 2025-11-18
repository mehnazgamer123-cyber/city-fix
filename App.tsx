
import React, { useState } from 'react';
import { Complaint } from './types';
import { ComplaintForm } from './components/ComplaintForm';
import { ComplaintList } from './components/ComplaintList';
import { MapView } from './components/MapView';

function App() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddComplaint = (complaint: Complaint) => {
    setComplaints(prevComplaints => [complaint, ...prevComplaints]);
    setToastMessage("Complaint submitted successfully!");
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-4 sm:p-6 lg:p-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 dark:text-white">
            Civic Complaint Reporter
          </h1>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
            Report municipal issues and see AI-powered analysis in action.
          </p>
        </header>

        <main className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <ComplaintForm onAddComplaint={handleAddComplaint} />
                    <div className="block lg:hidden">
                        <ComplaintList complaints={complaints} />
                    </div>
                </div>
                <div className="lg:col-span-3">
                    <MapView complaints={complaints} />
                </div>
                <div className="hidden lg:block lg:col-span-2">
                     <ComplaintList complaints={complaints} />
                </div>
            </div>
        </main>
      </div>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-green-500 text-white py-2 px-4 rounded-lg shadow-xl animate-bounce">
          {toastMessage}
        </div>
      )}
    </>
  );
}

export default App;
