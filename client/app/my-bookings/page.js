'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import toast from 'react-hot-toast';
import { getMyBookings, cancelBooking } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Calendar, Clock, DollarSign, XCircle, AlertTriangle, BookOpen } from 'lucide-react';

/**
 * Isolated Presentational Element visualizing validation lifecycle parameters.
 * Contextually switches themes between successful confirmation or canceled paths.
 */
function StatusBadge({ status: underlyingLifecycleStatusToken }) {
  const isTargetStateConfirmed = underlyingLifecycleStatusToken === 'confirmed';
  
  return (
    <span className={`badge font-semibold ${
      isTargetStateConfirmed 
        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
        : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full inline-block mr-1.5 ${
        isTargetStateConfirmed ? 'bg-green-500' : 'bg-red-500'
      }`} />
      {isTargetStateConfirmed ? 'Confirmed' : 'Cancelled'}
    </span>
  );
}

export default function MyBookingsPage() {
  const { getToken: retrieveSecurityAuthorizationToken } = useAuth();
  
  /* Foundation State Reservoirs managing localized reservation collection line items */
  const [registeredReservationNodes, setRegisteredReservationNodes] = useState([]);
  const [isDataIngestionPipelineLoading, setIsDataIngestionPipelineLoading] = useState(true);
  const [reservationTargetSelectedForCancellation, setReservationTargetSelectedForCancellation] = useState(null);
  const [isCancellationTransactionInFlight, setIsCancellationTransactionInFlight] = useState(false);

  /* Side-Effect: Commit contextual browser page title parameters on initial layout mount */
  useEffect(() => { 
    document.title = 'StudyNook – My Bookings'; 
  }, []);

  /**
   * Evaluates network session claims to synchronize local client booking lists.
   * Maps explicit relational database models back into structural frontend hooks.
   */
  const executeSynchronizedReservationLookup = async () => {
    setIsDataIngestionPipelineLoading(true);
    try {
      const compiledAuthorizationTokenBearer = await retrieveSecurityAuthorizationToken();
      const synchronizedPayloadResult = await getMyBookings(compiledAuthorizationTokenBearer);
      setRegisteredReservationNodes(synchronizedPayloadResult || []);
    } catch (infrastructureNetworkException) { 
      toast.error('Failed to load bookings'); 
    } finally { 
      setIsDataStreamLayerResolving(false); 
      setIsDataIngestionPipelineLoading(false);
    }
  };

  useEffect(() => { 
    executeSynchronizedReservationLookup(); 
  }, []);

  /**
   * Dispatches cryptographic authorization payloads to transition booking records states.
   * Modifies target allocation matrix entries dynamically on successful receipt response.
   */
  const triggerReservationRevocationPipeline = async () => {
    setIsCancellationTransactionInFlight(true);
    try {
      const compiledAuthorizationTokenBearer = await retrieveSecurityAuthorizationToken();
      await cancelBooking(reservationTargetSelectedForCancellation.id, compiledAuthorizationTokenBearer);
      
      toast.success('Booking cancelled');
      setRegisteredReservationNodes((currentActivePoolCache) => 
        currentActivePoolCache.map((individualReservationItem) => 
          individualReservationItem.id === reservationTargetSelectedForCancellation.id 
            ? { ...individualReservationItem, status: 'cancelled' } 
            : individualReservationItem
        )
      );
      setReservationTargetSelectedForCancellation(null);
    } catch (runtimeExceptionDescriptor) {
      toast.error(runtimeExceptionDescriptor.message || 'Cancel failed');
    } finally {
      setIsCancellationTransactionInFlight(false);
    }
  };

  /**
   * Safety Intercept Guard: Assesses calendar metrics to prevent historical dates drops.
   */
  const evaluateRevocationEligibilityWindow = (targetReservationNodeInstance) => {
    if (targetReservationNodeInstance.status !== 'confirmed') return false;
    const computedReservationExecutionDate = new Date(targetReservationNodeInstance.date);
    const isolatedClampedCurrentSystemDate = new Date(); 
    isolatedClampedCurrentSystemDate.setHours(0, 0, 0, 0);
    
    return computedReservationExecutionDate >= isolatedClampedCurrentSystemDate;
  };

  /**
   * Translates twenty-four-hour layout strings into standardized meridiem string notation.
   */
  const formatTimeVectorString = (rawUniversalTimeString) => {
    const [parsedHourSegment, parsedMinuteSegment] = rawUniversalTimeString.split(':');
    const computedNumericalHourValue = parseInt(parsedHourSegment);
    const resolvedDisplayHourValue = computedNumericalHourValue > 12 ? computedNumericalHourValue - 12 : computedNumericalHourValue;
    const determinedMeridiemIndicatorToken = computedNumericalHourValue >= 12 ? 'PM' : 'AM';
    
    return `${resolvedDisplayHourValue}:${parsedMinuteSegment} ${determinedMeridiemIndicatorToken}`;
  };

  if (isDataIngestionPipelineLoading) {
    return <LoadingSpinner text="Loading your bookings…" />;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Branding Substrate Section Overview Framing */}
      <div className="mb-10">
        <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-widest mb-1">Dashboard</p>
        <h1 className="section-title">My Bookings</h1>
      </div>

      {/* Conditional Interface Engine: Fallback rendering when dataset length evaluates to zero */}
      {registeredReservationNodes.length === 0 ? (
        <div className="text-center py-24 card p-12">
          <div className="w-20 h-20 bg-primary-50 dark:bg-primary-900/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <BookOpen className="w-10 h-10 text-primary-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No bookings yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Find and book your perfect study room</p>
          <Link href="/rooms" className="btn-primary ripple">Browse Rooms</Link>
        </div>
      ) : (
        
        /* Sequential Queue List Block mapping verified client transactions */
        <div className="space-y-4">
          {registeredReservationNodes.map((individualReservationNode) => (
            <div key={individualReservationNode.id} className="card p-5 flex flex-col sm:flex-row gap-4 hover:-translate-y-0.5">
              
              {/* Media Element Presentation Block wrapper */}
              <div className="relative w-full sm:w-28 h-28 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={individualReservationNode.room_image || 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400'}
                  alt={individualReservationNode.room_name} 
                  fill 
                  className="object-cover" 
                  unoptimized
                />
              </div>
              
              {/* Core Content Body Meta Array Elements */}
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Link 
                      href={`/rooms/${individualReservationNode.room_id}`} 
                      className="font-display font-semibold text-lg text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {individualReservationNode.room_name}
                    </Link>
                    {individualReservationNode.room_floor && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">{individualReservationNode.room_floor}</p>
                    )}
                  </div>
                  <StatusBadge status={individualReservationNode.status} />
                </div>
                
                {/* Metrics Parameter List Matrix Row */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-primary-500" />
                    {new Date(individualReservationNode.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary-500" />
                    {formatTimeVectorString(individualReservationNode.start_time)} – {formatTimeVectorString(individualReservationNode.end_time)}
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-gray-900 dark:text-white">
                    <DollarSign className="w-4 h-4 text-primary-500" />
                    ${parseFloat(individualReservationNode.total_cost).toFixed(2)}
                  </span>
                </div>
                
                {/* Optional Descriptive User Input Matrix String */}
                {individualReservationNode.special_note && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-1.5">
                    Note: {individualReservationNode.special_note}
                  </p>
                )}
              </div>
              
              {/* Dynamic Action Controls: Triggers confirmation drawer overlay */}
              {evaluateRevocationEligibilityWindow(individualReservationNode) && (
                <div className="flex sm:flex-col items-center justify-end">
                  <button 
                    onClick={() => setReservationTargetSelectedForCancellation(individualReservationNode)} 
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-all whitespace-nowrap"
                  >
                    <XCircle className="w-4 h-4" /> Cancel
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>
      )}

      {/* Synchronous Warning Overlay Terminal: Confirms transactional ক্যান্সেলেশন handlers */}
      {reservationTargetSelectedForCancellation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center animate-slide-up">
            <div className="w-16 h-16 bg-orange-50 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-orange-500" />
            </div>
            <h3 className="font-display font-bold text-xl mb-2 text-gray-900 dark:text-white">Cancel Booking?</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              Your booking for <strong className="text-gray-900 dark:text-white">{reservationTargetSelectedForCancellation.room_name}</strong> will be cancelled.
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setReservationTargetSelectedForCancellation(null)} 
                className="flex-1 btn-secondary"
              >
                Keep It
              </button>
              <button 
                onClick={triggerReservationRevocationPipeline} 
                disabled={isCancellationTransactionInFlight} 
                className="flex-1 btn-danger"
              >
                {isCancellationTransactionInFlight ? 'Cancelling…' : 'Cancel Booking'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}