
import React from 'react';
import { FeedbackEntry } from '../types';
import { CloseIcon } from './icons/CloseIcon';

interface FeedbackDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: FeedbackEntry;
}

const DetailItem: React.FC<{ label: string; value: string | React.ReactNode; className?: string }> = ({ label, value, className }) => (
  <div className={`py-3 sm:grid sm:grid-cols-3 sm:gap-4 ${className}`}>
    <dt className="text-sm font-medium text-gray-500">{label}</dt>
    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{value}</dd>
  </div>
);

const FeedbackDetailModal: React.FC<FeedbackDetailModalProps> = ({ isOpen, onClose, feedback }) => {
  if (!isOpen) {
    return null;
  }

  const getRatingBadge = (rating: string) => {
    const numRating = parseInt(rating, 10);
    let colorClasses = 'bg-gray-100 text-gray-800';
    if (numRating <= 2) colorClasses = 'bg-red-100 text-red-800';
    else if (numRating <= 4) colorClasses = 'bg-yellow-100 text-yellow-800';
    else if (numRating === 5) colorClasses = 'bg-green-100 text-green-800';
    
    return <span className={`px-3 py-1 text-sm leading-5 font-semibold rounded-full ${colorClasses}`}>{rating} / 5</span>;
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl transform transition-all">
        <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div className="sm:flex sm:items-start">
            <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
              <h3 className="text-xl leading-6 font-bold text-gray-900" id="modal-title">
                Feedback Details
              </h3>
              <p className="text-sm text-gray-500 mt-1">Full submission from {feedback.name}.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200 px-6">
            <DetailItem label="User" value={<><div className="font-semibold">{feedback.name}</div><div>{feedback.email}</div></>} />
            <DetailItem label="Submitted At" value={feedback.timestamp} />
            <DetailItem label="Industry" value={feedback.industry} />
            <DetailItem label="Found course via" value={feedback.foundVia} />
            <DetailItem label="Rating" value={getRatingBadge(feedback.rating)} />
            <DetailItem label="Improvement Suggestions" value={<p className="whitespace-pre-wrap">{feedback.improvement || 'N/A'}</p>} />
            <DetailItem label="Other Feedback" value={<p className="whitespace-pre-wrap">{feedback.otherFeedback || 'N/A'}</p>} className="border-b-0"/>
          </dl>
        </div>

        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-lg">
          <button
            type="button"
            className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        
        <button
            onClick={onClose}
            className="absolute top-0 right-0 mt-4 mr-4 text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default FeedbackDetailModal;
