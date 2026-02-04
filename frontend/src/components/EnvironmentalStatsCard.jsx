import React from 'react';
import { TrendingUp, Leaf, Zap, Droplet } from 'lucide-react';

/**
 * EnvironmentalStatsCard Component
 * 
 * Displays key environmental impact statistics and carbon reduction metrics.
 * This component is designed to work with the Environmental Impact Dashboard.
 * 
 * Props:
 * - title: string - Card title
 * - value: number - Main statistic value
 * - unit: string - Unit of measurement (e.g., 'kg CO2')
 * - icon: React component - Icon to display
 * - trend: number - Percentage change (positive = improvement)
 * - description: string - Additional context
 * - bgColor: string - Background color class
 */

const EnvironmentalStatsCard = ({
  title = 'Environmental Metric',
  value = 0,
  unit = 'kg CO2',
  icon: Icon = Leaf,
  trend = 0,
  description = 'This month',
  bgColor = 'bg-emerald-50',
}) => {
  const isTrendPositive = trend > 0;

  return (
    <div className={`${bgColor} rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300`}>
      {/* Header with icon */}
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-white rounded-lg shadow-sm">
          <Icon className="w-6 h-6 text-emerald-600" />
        </div>
        {trend !== 0 && (
          <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
            isTrendPositive 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}>
            <TrendingUp className="w-4 h-4" />
            {isTrendPositive ? '+' : ''}{trend}%
          </div>
        )}
      </div>

      {/* Title and Value */}
      <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
      <div className="flex items-baseline gap-2 mb-4">
        <p className="text-3xl font-bold text-gray-900">{value.toLocaleString('en-US', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })}</p>
        <span className="text-gray-500 font-medium">{unit}</span>
      </div>

      {/* Description */}
      <p className="text-gray-500 text-xs">{description}</p>

      {/* Progress indicator */}
      <div className="mt-4 h-2 bg-white rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
          style={{ width: `${Math.min((value / 1000) * 100, 100)}%` }}
        />
      </div>
    </div>
  );
};

export default EnvironmentalStatsCard;
