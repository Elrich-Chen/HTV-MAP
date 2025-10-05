'use client';

import { Location } from '@/types';
import { getCurrentBusyStatus, getBusyStatusColor, getBusyStatusText, getBusyStatusEmoji } from '@/utils/busyStatus';
import ActivityChart from './ActivityChart';
import { MapPin, Clock, Users, X } from 'lucide-react';

interface LocationCardProps {
  location: Location;
  onClose: () => void;
}

export default function LocationCard({ location, onClose }: LocationCardProps) {
  const currentStatus = getCurrentBusyStatus(location);
  const statusColor = getBusyStatusColor(currentStatus.status);
  const statusText = getBusyStatusText(currentStatus.status);
  const statusEmoji = getBusyStatusEmoji(currentStatus.status);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-labelledby="location-title"
      aria-describedby="location-description"
      aria-modal="true"
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b-2 border-gray-200 p-6 flex justify-between items-start rounded-t-2xl">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-5xl" role="img" aria-label={location.category}>
                {location.emoji}
              </span>
              <div>
                <h2 id="location-title" className="text-2xl font-bold text-gray-900">
                  {location.name}
                </h2>
                <p className="text-sm text-gray-600 capitalize">
                  {location.category}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-primary"
            aria-label="Close location details"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Current Status - Large and Prominent */}
          <div 
            className="p-6 rounded-xl border-4 text-center"
            style={{ 
              backgroundColor: `${statusColor}15`,
              borderColor: statusColor 
            }}
          >
            <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
              Right Now
            </p>
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="text-6xl" role="img" aria-label={`Status: ${statusText}`}>
                {statusEmoji}
              </span>
              <div className="text-left">
                <p 
                  className="text-3xl font-bold"
                  style={{ color: statusColor }}
                >
                  {statusText}
                </p>
                <p className="text-xl text-gray-700 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  ~{currentStatus.estimatedPeople} people
                </p>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="space-y-3">
            <div className="flex items-start gap-3 text-gray-700">
              <MapPin className="w-6 h-6 mt-1 flex-shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold text-lg">Address</p>
                <p id="location-description" className="text-base">{location.address}</p>
              </div>
            </div>

            {location.description && (
              <div className="flex items-start gap-3 text-gray-700">
                <Clock className="w-6 h-6 mt-1 flex-shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-lg">About</p>
                  <p className="text-base">{location.description}</p>
                </div>
              </div>
            )}
          </div>

          {/* Activity Chart */}
          <div className="pt-4 border-t-2 border-gray-200">
            <ActivityChart location={location} />
          </div>

          {/* Accessibility Note */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 text-center">
            <p className="text-sm text-blue-800">
              💡 <strong>Tip:</strong> Visit during <span className="font-semibold">quiet times</span> (shown in green) for a more comfortable experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}