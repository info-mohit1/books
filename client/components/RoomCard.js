'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Users, ChevronRight } from 'lucide-react';

/* Dictionary registry that maps specific workspace attributes to visual emojis */
const PLATFORM_AMENITY_GRAPHICS_MAP = {
  'Wi-Fi': '📶', 
  'Whiteboard': '🖊️', 
  'Projector': '📽️',
  'Power Outlets': '🔌', 
  'Quiet Zone': '🔇', 
  'Air Conditioning': '❄️',
  'AC': '❄️' /* Essential Alignment: Safe fallback to match database core values */
};

export default function RoomCard({ room: isolatedRoomEntityNode }) {
  
  /* Fallback Layer: Guards against undefined database arrays to avoid runtime breaks */
  const aggregatedAmenitiesMatrix = Array.isArray(isolatedRoomEntityNode?.amenities) 
    ? isolatedRoomEntityNode.amenities 
    : [];
    
  const dynamicVisibleAmenitiesCollection = aggregatedAmenitiesMatrix.slice(0, 3);
  const remainingAmenitiesCount = Math.max(0, aggregatedAmenitiesMatrix.length - 3);

  /* Computes localized text constraints to maintain symmetrical card dimensions across the grid */
  const targetRawDescription = isolatedRoomEntityNode?.description || '';
  const structuredTruncatedDescription = targetRawDescription.length > 100 
    ? `${targetRawDescription.substring(0, 100)}…` 
    : targetRawDescription;

  /* Resolves potential primary database key conflicts across structural ORM definitions */
  const cleanStructuralRecordIdentifier = isolatedRoomEntityNode?.id || isolatedRoomEntityNode?._id;

  return (
    <div className="card group flex flex-col h-full hover:-translate-y-1">
      <div className="relative w-full h-52 overflow-hidden">
        <Image
          src={isolatedRoomEntityNode?.image || 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800'}
          alt={isolatedRoomEntityNode?.name || 'Study Room'}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          unoptimized
        />
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-primary-700 dark:text-primary-400 shadow">
          ${isolatedRoomEntityNode?.hourly_rate}/hr
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-display font-semibold text-lg text-gray-900 dark:text-white leading-tight line-clamp-1">
          {isolatedRoomEntityNode?.name}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed flex-1">
          {structuredTruncatedDescription}
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {isolatedRoomEntityNode?.floor}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {isolatedRoomEntityNode?.capacity} seats
          </span>
        </div>

        {aggregatedAmenitiesMatrix.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {dynamicVisibleAmenitiesCollection.map((individualAmenityToken) => (
              <span 
                key={individualAmenityToken} 
                className="badge bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
              >
                {PLATFORM_AMENITY_GRAPHICS_MAP[individualAmenityToken] || '✓'} {individualAmenityToken}
              </span>
            ))}
            {remainingAmenitiesCount > 0 && (
              <span className="badge bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                +{remainingAmenitiesCount} more
              </span>
            )}
          </div>
        )}

        <Link
          href={`/rooms/${cleanStructuralRecordIdentifier}`}
          className="btn-primary ripple mt-2 flex items-center justify-center gap-2 text-sm"
        >
          View Details <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}