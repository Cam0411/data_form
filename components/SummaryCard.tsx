
import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color?: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon, color = 'bg-blue-600' }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 flex items-center space-x-6">
      <div className={`${color} p-4 rounded-full`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
};

export default SummaryCard;
