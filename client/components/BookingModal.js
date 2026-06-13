'use client';

import { useState, useEffect } from 'react';
import { useAuth, useUser } from '@clerk/nextjs';
import toast from 'react-hot-toast';
import { createBooking } from '../lib/api';
import { X, Calendar, Clock, DollarSign } from 'lucide-react';

/* Global operational calendar scheduling matrix mapping available daily session windows */
const GLOBAL_APPLICATION_TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
];

export default function BookingModal({ 
  room: selectedTargetRoomNode, 
  onClose: terminateActiveModalContext, 
  onSuccess: triggerParentDatasetReload 
}) {
  const { getToken: retrieveSecureSessionToken } = useAuth();
  const { user: initializedClerkUserProfile } = useUser();
  
  /* Unified state matrix tracking contextual booking fields asynchronously */
  const [reservationScheduleFields, setReservationScheduleFields] = useState({ 
    date: '', 
    startTime: '', 
    endTime: '', 
    specialNote: '' 
  });
  
  const [isTransactionPipelineLoading, setIsTransactionPipelineLoading] = useState(false);
  const [dynamicallyCalculatedCost, setDynamicallyCalculatedCost] = useState(0);

  /* Extracting current ISO calendar standard checkpoint to suppress historical dates selection */
  const optimizedCurrentDateBound = new Date().toISOString().split('T')[0];

  /* Analytical Engine: Synchronizes and monitors session duration blocks to adjust financial charges */
  useEffect(() => {
    const { startTime: segmentStartTime, endTime: segmentEndTime } = reservationScheduleFields;
    
    if (segmentStartTime && segmentEndTime) {
      const parsedNumericalStartHour = parseInt(segmentStartTime.split(':')[0], 10);
      const parsedNumericalEndHour = parseInt(segmentEndTime.split(':')[0], 10);
      
      if (parsedNumericalEndHour > parsedNumericalStartHour) {
        const netCalculatedDurationHours = parsedNumericalEndHour - parsedNumericalStartHour;
        const assignedHourlyBillingRate = parseFloat(selectedTargetRoomNode?.hourly_rate || 0);
        
        setDynamicallyCalculatedCost(netCalculatedDurationHours * assignedHourlyBillingRate);
      } else {
        setDynamicallyCalculatedCost(0);
      }
    }
  }, [reservationScheduleFields.startTime, reservationScheduleFields.endTime, selectedTargetRoomNode?.hourly_rate]);

  /* Filter Pipeline: Generates dynamic subset records ensuring end points execute ahead of start values */
  const admissibleTerminalTimeSlots = GLOBAL_APPLICATION_TIME_SLOTS.filter(
    (individualTimeToken) => individualTimeToken > reservationScheduleFields.startTime
  );

  /**
   * Orchestrates system reservation payload composition and commits transaction pipelines.
   */
  const executeReservationTransactionSubmission = async (formSubmissionInterceptEvent) => {
    formSubmissionInterceptEvent.preventDefault();
    
    const { date: targetDate, startTime: targetStart, endTime: targetEnd, specialNote: targetNote } = reservationScheduleFields;
    
    if (!targetDate || !targetStart || !targetEnd) {
      return toast.error('Please fill in all required fields');
    }
    if (dynamicallyCalculatedCost <= 0) {
      return toast.error('End time must be after start time');
    }
    
    setIsTransactionPipelineLoading(true);
    
    try {
      const secureIdentityVerificationToken = await retrieveSecureSessionToken();
      
      /* Essential Database Mapping Structural Payload Configuration */
      const targetSubmissionPayload = {
        room_id: selectedTargetRoomNode?.id || selectedTargetRoomNode?._id,
        date: targetDate,
        start_time: targetStart,
        end_time: targetEnd,
        total_cost: dynamicallyCalculatedCost,
        special_note: targetNote,
        user_name: initializedClerkUserProfile?.fullName || initializedClerkUserProfile?.firstName || '',
        user_email: initializedClerkUserProfile?.primaryEmailAddress?.emailAddress || '',
      };

      await createBooking(targetSubmissionPayload, secureIdentityVerificationToken);
      
      toast.success('Room booked successfully! 🎉');
      triggerParentDatasetReload?.();
      terminateActiveModalContext();
    } catch (infrastructureNetworkFault) {
      toast.error(infrastructureNetworkFault.message || 'Booking failed. Please try again.');
    } finally {
      setIsTransactionPipelineLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
        
        {/* Modal Window Control and Context Branding Header Bar */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white">Book Room</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {selectedTargetRoomNode?.name}
            </p>
          </div>
          <button 
            onClick={terminateActiveModalContext} 
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Primary Operational Input Form Substrate */}
        <form onSubmit={executeReservationTransactionSubmission} className="p-6 space-y-4">
          
          {/* Calendar Checkpoint Entry Node */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              <Calendar className="w-4 h-4 inline mr-1" />Date *
            </label>
            <input 
              type="date" 
              min={optimizedCurrentDateBound} 
              value={reservationScheduleFields.date}
              onChange={(nativeEvent) => setReservationScheduleFields({ ...reservationScheduleFields, date: nativeEvent.target.value })}
              className="input-field" 
              required 
            />
          </div>

          {/* Symmetrical Chronological Boundary Split Fields Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                <Clock className="w-4 h-4 inline mr-1" />Start Time *
              </label>
              <select 
                value={reservationScheduleFields.startTime} 
                onChange={(nativeEvent) => setReservationScheduleFields({ ...reservationScheduleFields, startTime: nativeEvent.target.value, endTime: '' })} 
                className="input-field" 
                required
              >
                <option value="">Select</option>
                {GLOBAL_APPLICATION_TIME_SLOTS.slice(0, -1).map((individualSlotToken) => (
                  <option key={individualSlotToken} value={individualSlotToken}>{individualSlotToken}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">End Time *</label>
              <select 
                value={reservationScheduleFields.endTime} 
                onChange={(nativeEvent) => setReservationScheduleFields({ ...reservationScheduleFields, endTime: nativeEvent.target.value })} 
                className="input-field" 
                required 
                disabled={!reservationScheduleFields.startTime}
              >
                <option value="">Select</option>
                {admissibleTerminalTimeSlots.map((individualSlotToken) => (
                  <option key={individualSlotToken} value={individualSlotToken}>{individualSlotToken}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional Rich Narrative/Special Demands Form Node */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Special Note (optional)</label>
            <textarea 
              value={reservationScheduleFields.specialNote} 
              onChange={(nativeEvent) => setReservationScheduleFields({ ...reservationScheduleFields, specialNote: nativeEvent.target.value })}
              className="input-field resize-none" 
              rows={2} 
              placeholder="Any special requirements..." 
            />
          </div>

          {/* Real-Time Live Financial Invoice Ledger Feed */}
          {dynamicallyCalculatedCost > 0 && (
            <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 flex items-center justify-between">
              <span className="text-sm font-medium text-primary-800 dark:text-primary-300 flex items-center gap-1.5">
                <DollarSign className="w-4 h-4" />Total Cost
              </span>
              <span className="text-xl font-bold text-primary-700 dark:text-primary-400">
                ${dynamicallyCalculatedCost.toFixed(2)}
              </span>
            </div>
          )}

          {/* Interaction Lifecycle Action Controls Substrate */}
          <div className="flex gap-3 pt-2">
            <button 
              type="button" 
              onClick={terminateActiveModalContext} 
              className="flex-1 btn-secondary py-2.5"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isTransactionPipelineLoading} 
              className="flex-1 btn-primary py-2.5 ripple"
            >
              {isTransactionPipelineLoading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}