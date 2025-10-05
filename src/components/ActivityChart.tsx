'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Location, ActivityChartData } from '@/types';
import { getBusyStatusColor } from '@/utils/busyStatus';

interface ActivityChartProps {
  location: Location;
}

export default function ActivityChart({ location }: ActivityChartProps) {
  // Convert busy schedule to chart data
  const chartData: ActivityChartData[] = location.busySchedule.map((period) => ({
    hour: formatHour(period.hour),
    people: period.estimatedPeople,
    status: period.status,
  }));

  // Get current hour for highlighting
  const currentHour = new Date().getHours();

  return (
    <div className="w-full h-full" aria-label={`Activity chart for ${location.name}`}>
      <h3 className="text-xl font-bold mb-2 text-gray-800">
        Typical Busy Times
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Expected number of people throughout the day
      </p>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart 
          data={chartData}
          margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis 
            dataKey="hour" 
            tick={{ fontSize: 14, fill: '#4B5563' }}
            interval={2}
            label={{ value: 'Time of Day', position: 'insideBottom', offset: -15, style: { fontSize: 14, fill: '#4B5563' } }}
          />
          <YAxis 
            tick={{ fontSize: 14, fill: '#4B5563' }}
            label={{ value: 'People', angle: -90, position: 'insideLeft', style: { fontSize: 14, fill: '#4B5563' } }}
          />
          <Tooltip 
            content={<CustomTooltip />}
            cursor={{ fill: 'rgba(79, 70, 229, 0.1)' }}
          />
          <Bar 
            dataKey="people" 
            radius={[8, 8, 0, 0]}
            maxBarSize={40}
          >
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={getBusyStatusColor(entry.status)}
                opacity={index === currentHour ? 1 : 0.7}
                stroke={index === currentHour ? '#1F2937' : 'none'}
                strokeWidth={index === currentHour ? 2 : 0}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      
      {/* Legend */}
      <div className="mt-4 flex justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#10B981' }}></div>
          <span className="text-gray-700">😊 Quiet</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#F59E0B' }}></div>
          <span className="text-gray-700">🙂 Moderate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#EF4444' }}></div>
          <span className="text-gray-700">😰 Busy</span>
        </div>
      </div>
      
      <p className="text-center text-sm text-gray-500 mt-3">
        Current time highlighted with border
      </p>
    </div>
  );
}

// Custom tooltip for better accessibility
function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const data = payload[0].payload as ActivityChartData;
    return (
      <div className="bg-white border-2 border-gray-200 rounded-lg p-3 shadow-lg">
        <p className="font-bold text-gray-800">{data.hour}</p>
        <p className="text-gray-700">
          <span className="font-semibold">{data.people}</span> people expected
        </p>
        <p className="text-sm text-gray-600 capitalize">
          Status: {data.status}
        </p>
      </div>
    );
  }
  return null;
}

// Helper function to format hour
function formatHour(hour: number): string {
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
}