
import React, { useState, useEffect, useCallback } from 'react';
import { FeedbackEntry } from '../types';
import { GoogleGenAI } from '@google/genai';

interface EmailDraftModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: FeedbackEntry;
}

const EmailDraftModal: React.FC<EmailDraftModalProps> = ({ isOpen, onClose, feedback }) => {
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateDraft = useCallback(async (feedback: FeedbackEntry) => {
    setIsLoading(true);
    setError(null);
    setDraft('');

    if (!process.env.API_KEY) {
      setError("API key is not configured.");
      setIsLoading(false);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        You are a helpful and friendly customer support assistant. 
        Write a professional and concise email responding to a user's feedback.

        User Details:
        - Name: ${feedback.name}
        - Email: ${feedback.email}
        - Rating: ${feedback.rating} out of 5

        User Feedback:
        - What could be improved for a 5-star rating: "${feedback.improvement}"
        - Other feedback: "${feedback.otherFeedback}"

        Instructions:
        1. Start with a friendly greeting, addressing the user by their name.
        2. Thank them for taking the time to provide feedback.
        3. Acknowledge their rating (${feedback.rating}/5).
        4. Briefly and positively address their specific feedback points regarding improvements. Avoid making promises you can't keep, instead use phrases like "we'll look into this" or "we appreciate this suggestion".
        5. End with a positive closing, like "Best regards" or "Sincerely".
        6. Do not include a subject line. The output should only be the email body.
      `;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setDraft(response.text?.trim() ?? "Could not generate draft.");

    } catch (e: any) {
      console.error("Error generating email draft:", e);
      setError("Failed to generate email draft. Please check the console for details.");
      setDraft("Hello [Name],\n\nThank you for your feedback.\n\nBest regards,\nThe Team");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      generateDraft(feedback);
    }
  }, [isOpen, feedback, generateDraft]);

  const handleSendEmail = () => {
    const subject = encodeURIComponent("Regarding your feedback");
    const body = encodeURIComponent(draft);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${feedback.email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center" id="my-modal">
      <div className="relative mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
        <div className="mt-3 text-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Draft Email to {feedback.name}</h3>
          <div className="mt-2 px-7 py-3">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-56">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                <p className="mt-4 text-gray-600">Generating draft with Gemini...</p>
              </div>
            ) : error ? (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <strong className="font-bold">Error:</strong>
                <span className="block sm:inline ml-2">{error}</span>
              </div>
            ) : (
              <textarea
                className="w-full h-56 p-2 border rounded-md text-left"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Email draft"
              />
            )}
          </div>
          <div className="items-center px-4 py-3 space-x-4">
            <button
              onClick={handleSendEmail}
              disabled={isLoading || !!error}
              className="px-4 py-2 bg-blue-600 text-white text-base font-medium rounded-md w-auto shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400"
            >
              Open Draft in Gmail
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 text-base font-medium rounded-md w-auto shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailDraftModal;
