
import React, 'react';
import { useFetchData } from './hooks/useFetchData';
import Dashboard from './components/Dashboard';
import SummaryCard from './components/SummaryCard';
import { UsersIcon } from './components/icons/UsersIcon';
import { RefreshIcon } from './components/icons/RefreshIcon';
import { StarIcon } from './components/icons/StarIcon';
import { ThumbUpIcon } from './components/icons/ThumbUpIcon';
import { ThumbDownIcon } from './components/icons/ThumbDownIcon';
import { SearchIcon } from './components/icons/SearchIcon';

const App: React.FC = () => {
  const { data, loading, error, refetch } = useFetchData('https://script.google.com/macros/s/AKfycbxijb-RSiJKn-5ISMiE1HBtDfGppBdxssLRu1dPRHU2jqrgwVVymYIU6jFJTebDJmcu/exec');
  const [searchQuery, setSearchQuery] = React.useState('');

  const summaryStats = React.useMemo(() => {
    if (!data) return { averageRating: '0.0', fiveStarCount: '0', lowRatingCount: '0' };
    
    const totalRatings = data.reduce((sum, entry) => sum + parseInt(entry.rating, 10), 0);
    const averageRating = data.length > 0 ? (totalRatings / data.length).toFixed(1) : '0.0';
    const fiveStarCount = data.filter(entry => entry.rating === '5').length.toString();
    const lowRatingCount = data.filter(entry => parseInt(entry.rating, 10) <= 2).length.toString();

    return { averageRating, fiveStarCount, lowRatingCount };
  }, [data]);

  const filteredData = React.useMemo(() => {
    if (!data) return [];
    if (!searchQuery) return data;

    return data.filter(entry => {
      const query = searchQuery.toLowerCase();
      return (
        entry.name.toLowerCase().includes(query) ||
        entry.email.toLowerCase().includes(query) ||
        entry.industry.toLowerCase().includes(query) ||
        entry.improvement.toLowerCase().includes(query) ||
        entry.otherFeedback.toLowerCase().includes(query)
      );
    });
  }, [data, searchQuery]);


  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Feedback Dashboard</h1>
              <p className="text-gray-600 mt-1">A summary of user survey responses.</p>
            </div>
            <button
              onClick={() => refetch()}
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Refresh data"
            >
              <RefreshIcon className={`h-5 w-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </header>
        
        {data && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <SummaryCard title="Total Feedbacks" value={data.length.toString()} icon={<UsersIcon className="h-6 w-6 text-white" />} color="bg-blue-600" />
              <SummaryCard title="Average Rating" value={summaryStats.averageRating} icon={<StarIcon className="h-6 w-6 text-white" />} color="bg-amber-500" />
              <SummaryCard title="5-Star Ratings" value={summaryStats.fiveStarCount} icon={<ThumbUpIcon className="h-6 w-6 text-white" />} color="bg-green-500" />
              <SummaryCard title="Low Ratings" value={summaryStats.lowRatingCount} icon={<ThumbDownIcon className="h-6 w-6 text-white" />} color="bg-red-500" />
            </div>
            <div className="mb-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by name, email, feedback..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>
          </>
        )}

        <main>
          {loading && !data && ( // Only show big spinner on initial load
             <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
             </div>
          )}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <strong className="font-bold">Error:</strong>
              <span className="block sm:inline ml-2">{error}</span>
            </div>
          )}
          {data && <Dashboard data={filteredData} hasSearchQuery={searchQuery.length > 0} />}
        </main>
      </div>
    </div>
  );
};

export default App;
