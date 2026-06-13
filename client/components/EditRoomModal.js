'use client';

import { useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import toast from 'react-hot-toast';
import { updateRoom } from '../lib/api';
import { X } from 'lucide-react';

/* Institutional constants registry for workspace facility allocation options */
const CORE_PLATFORM_AMENITIES_CATALOG = [
  'Whiteboard', 
  'Projector', 
  'Wi-Fi', 
  'Power Outlets', 
  'Quiet Zone', 
  'Air Conditioning'
];

export default function EditRoomModal({ 
  room: activeContextRoomNode, 
  onClose: invokeModalTerminationSignal, 
  onSuccess: triggerParentRefreshSequence 
}) {
  const { getToken: fetchSessionSecurityToken } = useAuth();
  
  /* Encapsulated transactional matrix holding the contextual state data fields */
  const [operationalFormFields, setOperationalFormFields] = useState({
    name: activeContextRoomNode?.name || '',
    description: activeContextRoomNode?.description || '',
    image: activeContextRoomNode?.image || '',
    floor: activeContextRoomNode?.floor || '',
    capacity: activeContextRoomNode?.capacity || '',
    hourly_rate: activeContextRoomNode?.hourly_rate || '',
    amenities: Array.isArray(activeContextRoomNode?.amenities) ? activeContextRoomNode.amenities : [],
  });
  
  const [isSubmissionPipelineLoading, setIsSubmissionPipelineLoading] = useState(false);

  /**
   * Modifies the internal array collection based on active token interactions.
   * @param {string} targetAmenityToken - The string value identifier representing the checked item.
   */
  const executeAmenityStateToggling = (targetAmenityToken) => {
    setOperationalFormFields((priorStateMatrix) => {
      const isItemCurrentlyPresent = priorStateMatrix.amenities.includes(targetAmenityToken);
      
      return {
        ...priorStateMatrix,
        amenities: isItemCurrentlyPresent
          ? priorStateMatrix.amenities.filter((individualItem) => individualItem !== targetAmenityToken)
          : [...priorStateMatrix.amenities, targetAmenityToken]
      };
    });
  };

  /**
   * Processes input mutation triggers across diverse dynamic text nodes securely.
   */
  const handleGenericInputMutation = (targetFieldKey, dynamicSyntheticEvent) => {
    const freshInputExtraction = dynamicSyntheticEvent.target.value;
    setOperationalFormFields((priorStateMatrix) => ({
      ...priorStateMatrix,
      [targetFieldKey]: freshInputExtraction
    }));
  };

  /**
   * Orchestrates database transactions, type validations, and bearer integration.
   */
  const handleFormTransactionSubmission = async (formSubmissionInterceptEvent) => {
    formSubmissionInterceptEvent.preventDefault();
    
    if (!operationalFormFields.name || !operationalFormFields.description) {
      return toast.error('Name and description are required');
    }
    
    setIsSubmissionPipelineLoading(true);
    
    try {
      const authorizedBearerToken = await fetchSessionSecurityToken();
      
      /* Parsing Engine: Transports standard local values into raw numeric/float structures */
      const optimizedExecutionPayload = { 
        ...operationalFormFields, 
        capacity: parseInt(operationalFormFields.capacity, 10), 
        hourly_rate: parseFloat(operationalFormFields.hourly_rate) 
      };

      const targetDatabaseRecordIdentifier = activeContextRoomNode?.id || activeContextRoomNode?._id;

      await updateRoom(targetDatabaseRecordIdentifier, optimizedExecutionPayload, authorizedBearerToken);
      
      toast.success('Room updated successfully!');
      triggerParentRefreshSequence?.();
      invokeModalTerminationSignal();
    } catch (infrastructureTransmissionFault) {
      toast.error(infrastructureTransmissionFault.message || 'Update failed');
    } finally {
      setIsSubmissionPipelineLoading(false);
    }
  };

  /* Structural blueprint mapping standard metadata configuration targets */
  const structuralFieldBlueprintConfiguration = [
    { interfaceLabel: 'Room Name *', mapKey: 'name', inputRenderType: 'text', textPlaceholder: 'e.g., Quiet Reading Room A' },
    { interfaceLabel: 'Image URL', mapKey: 'image', inputRenderType: 'url', textPlaceholder: 'https://example.com/image.jpg' },
    { interfaceLabel: 'Floor', mapKey: 'floor', inputRenderType: 'text', textPlaceholder: 'e.g., 3rd Floor' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
        
        {/* Modal Window Header Subsection */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800">
          <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white">Edit Room</h2>
          <button 
            onClick={invokeModalTerminationSignal} 
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Primary Data Input Form Substrate */}
        <form onSubmit={handleFormTransactionSubmission} className="p-6 space-y-4">
          
          {structuralFieldBlueprintConfiguration.map((individualFieldMeta) => (
            <div key={individualFieldMeta.mapKey}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                {individualFieldMeta.interfaceLabel}
              </label>
              <input 
                type={individualFieldMeta.inputRenderType} 
                value={operationalFormFields[individualFieldMeta.mapKey]} 
                onChange={(nativeEventNode) => handleGenericInputMutation(individualFieldMeta.mapKey, nativeEventNode)}
                className="input-field" 
                placeholder={individualFieldMeta.textPlaceholder} 
                required={individualFieldMeta.interfaceLabel.includes('*')} 
              />
            </div>
          ))}

          {/* Symmetrical Operational Bounds Dimension Grid (Capacity & Price Scale) */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Capacity *</label>
              <input 
                type="number" 
                min="1" 
                value={operationalFormFields.capacity} 
                onChange={(nativeEventNode) => handleGenericInputMutation('capacity', nativeEventNode)}
                className="input-field" 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Hourly Rate ($) *</label>
              <input 
                type="number" 
                min="0" 
                step="0.5" 
                value={operationalFormFields.hourly_rate} 
                onChange={(nativeEventNode) => handleGenericInputMutation('hourly_rate', nativeEventNode)}
                className="input-field" 
                required 
              />
            </div>
          </div>

          {/* Expanded Rich Narrative/Description Text Segment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description *</label>
            <textarea 
              value={operationalFormFields.description} 
              onChange={(nativeEventNode) => handleGenericInputMutation('description', nativeEventNode)}
              className="input-field resize-none" 
              rows={3} 
              required 
            />
          </div>

          {/* Checklist Array Node Tracking Available Building Facilities */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amenities</label>
            <div className="grid grid-cols-2 gap-2">
              {CORE_PLATFORM_AMENITIES_CATALOG.map((individualAmenityItem) => (
                <label 
                  key={individualAmenityItem} 
                  className="flex items-center gap-2.5 p-2.5 rounded-xl border border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <input 
                    type="checkbox" 
                    checked={operationalFormFields.amenities.includes(individualAmenityItem)} 
                    onChange={() => executeAmenityStateToggling(individualAmenityItem)} 
                    className="accent-primary-600 w-4 h-4" 
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{individualAmenityItem}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Execution Pipeline Interactivity Action Controls */}
          <div className="flex gap-3 pt-2">
            <button 
              type="button" 
              onClick={invokeModalTerminationSignal} 
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmissionPipelineLoading} 
              className="flex-1 btn-primary ripple"
            >
              {isSubmissionPipelineLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}