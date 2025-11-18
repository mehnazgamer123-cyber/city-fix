
import React, { useState } from 'react';
import { Complaint, ComplaintType, Location } from '../types';
import { analyzeComplaint } from '../services/geminiService';
import { GarbageIcon, LocationIcon, LoadingSpinner, PotholeIcon, StreetlightIcon } from './icons';

interface ComplaintFormProps {
  onAddComplaint: (complaint: Complaint) => void;
}

export const ComplaintForm: React.FC<ComplaintFormProps> = ({ onAddComplaint }) => {
  const [type, setType] = useState<ComplaintType>(ComplaintType.POTHOLE);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | undefined>(undefined);
  const [location, setLocation] = useState<Location | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleGetLocation = () => {
    setIsLocating(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsLocating(false);
      },
      (err) => {
        setError(`Error getting location: ${err.message}`);
        setIsLocating(false);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('Description is required.');
      return;
    }
    if (!location) {
        setError('Location is required.');
        return;
    }
    setError(null);
    setIsSubmitting(true);

    const { priority, suggestedAction } = await analyzeComplaint(type, description);

    const newComplaint: Complaint = {
      id: new Date().toISOString(),
      type,
      description,
      image,
      location,
      priority,
      suggestedAction,
    };
    onAddComplaint(newComplaint);

    // Reset form
    setType(ComplaintType.POTHOLE);
    setDescription('');
    setImage(undefined);
    setLocation(null);
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) fileInput.value = '';

    setIsSubmitting(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Report an Issue</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Issue Type</label>
          <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-100 dark:bg-slate-700 p-1">
            {[ComplaintType.POTHOLE, ComplaintType.GARBAGE, ComplaintType.STREETLIGHT].map((issueType) => (
                <button
                    key={issueType}
                    type="button"
                    onClick={() => setType(issueType)}
                    className={`flex items-center justify-center gap-2 p-3 rounded-md text-sm font-semibold transition-colors ${type === issueType ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'}`}
                >
                    {issueType === ComplaintType.POTHOLE && <PotholeIcon className="w-5 h-5" />}
                    {issueType === ComplaintType.GARBAGE && <GarbageIcon className="w-5 h-5" />}
                    {issueType === ComplaintType.STREETLIGHT && <StreetlightIcon className="w-5 h-5" />}
                    <span>{issueType}</span>
                </button>
            ))}
          </div>
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Description</label>
          <textarea
            id="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-slate-900 dark:text-white"
            placeholder={`e.g., "Large pothole in front of 123 Main St."`}
          />
        </div>

        <div>
          <label htmlFor="file-upload" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Add a Photo (Optional)</label>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          {image && <img src={image} alt="Preview" className="mt-4 rounded-lg h-32 w-32 object-cover" />}
        </div>
        
        <div>
            <button
                type="button"
                onClick={handleGetLocation}
                disabled={isLocating}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition disabled:opacity-50"
            >
                {isLocating ? (
                    <LoadingSpinner className="w-5 h-5 animate-spin" />
                ) : (
                    <LocationIcon className="w-5 h-5" />
                )}
                <span>{location ? `Location Acquired (${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)})` : 'Get My Location'}</span>
            </button>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 transition flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
              <>
                <LoadingSpinner className="w-5 h-5 animate-spin"/>
                <span>Submitting...</span>
              </>
          ) : (
              'Submit Complaint'
          )}
        </button>
      </form>
    </div>
  );
};
