
import React, { useState } from 'react';
import { FeedbackEntry } from '../types';
import { MailIcon } from './icons/MailIcon';
import EmailDraftModal from './EmailDraftModal';
import FeedbackDetailModal from './FeedbackDetailModal';

interface DashboardProps {
  data: FeedbackEntry[];
  hasSearchQuery: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ data, hasSearchQuery }) => {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackEntry | null>(null);

  const handleOpenEmailModal = (e: React.MouseEvent, entry: FeedbackEntry) => {
    e.stopPropagation(); // Prevent triggering the row's onClick event
    setSelectedFeedback(entry);
    setIsEmailModalOpen(true);
  };

  const handleCloseEmailModal = () => {
    setIsEmailModalOpen(false);
    setSelectedFeedback(null);
  };
  
  const handleOpenDetailModal = (entry: FeedbackEntry) => {
    setSelectedFeedback(entry);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedFeedback(null);
  };

  const getRatingColor = (rating: string) => {
    const numRating = parseInt(rating, 10);
    if (numRating <= 2) return 'bg-red-100 text-red-800';
    if (numRating <= 4) return 'bg-yellow-100 text-yellow-800';
    if (numRating === 5) return 'bg-green-100 text-green-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <>
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Industry</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Feedback</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted At</th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((entry, index) => (
                <tr 
                  key={index} 
                  onClick={() => handleOpenDetailModal(entry)}
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{entry.name}</div>
                    <div className="text-sm text-gray-500">{entry.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.industry}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getRatingColor(entry.rating)}`}>
                      {entry.rating} / 5
                    </span>
                  </td>
                  <td className="px-6 py-4 max-w-sm">
                     <div className="text-sm text-gray-900 truncate" title={entry.improvement}>{entry.improvement}</div>
                     <div className="text-sm text-gray-500 truncate" title={entry.otherFeedback}>{entry.otherFeedback}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.timestamp}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                      onClick={(e) => handleOpenEmailModal(e, entry)}
                      className="inline-flex items-center p-2 border border-transparent rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      title={`Send email to ${entry.name}`}
                      aria-label={`Draft an email to ${entry.name}`}
                    >
                      <MailIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
         {data.length === 0 && (
           <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900">{hasSearchQuery ? "No Results Found" : "No Feedback Found"}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {hasSearchQuery ? "Try adjusting your search criteria." : "There are no survey responses to display at this time."}
              </p>
           </div>
         )}
      </div>
      {selectedFeedback && (
        <EmailDraftModal
          isOpen={isEmailModalOpen}
          onClose={handleCloseEmailModal}
          feedback={selectedFeedback}
        />
      )}
      {selectedFeedback && (
        <FeedbackDetailModal
          isOpen={isDetailModalOpen}
          onClose={handleCloseDetailModal}
          feedback={selectedFeedback}
        />
      )}
    </>
  );
};

export default Dashboard;
