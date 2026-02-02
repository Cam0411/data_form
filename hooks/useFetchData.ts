
import { useState, useEffect, useCallback } from 'react';
import { FeedbackEntry } from '../types';

export const useFetchData = (url: string) => {
  const [data, setData] = useState<FeedbackEntry[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(url, { cache: 'no-store' }); // Disable cache to get fresh data
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await rawDataToFeedbackEntries(response);
      setData(result);
    } catch (e: any) {
      setError(e.message || 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};

const rawDataToFeedbackEntries = async (response: Response): Promise<FeedbackEntry[]> => {
    const jsonResponse = await response.json();
    const rawData: any[] = jsonResponse.data;

    if (!Array.isArray(rawData)) {
        console.error("API response 'data' is not an array");
        return [];
    }
    
    return rawData.map((item: any) => {
        return {
            timestamp: item["Timestamp"] ? new Date(item["Timestamp"]).toLocaleString() : 'N/A',
            name: item["Name"] || 'N/A',
            email: item["Email address"] || 'N/A',
            industry: item["What industry do you work in?"] || 'N/A',
            foundVia: item["How did you find out about this course?"] || 'N/A',
            rating: String(item["On a scale of 1 - 5 how would you rate this course?"]) || 'N/A',
            improvement: item["What could be different to make it a 5 rating?"] || 'N/A',
            otherFeedback: item["Any other feedback?"] || 'N/A',
        };
    }).filter(entry => entry.email && entry.email !== 'N/A' && entry.email.includes('@')); // Filter out entries without a valid email
}