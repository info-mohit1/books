'use client';

import { useEffect, useState, useCallback } from 'react';
import { getRooms } from '../../lib/api';
import RoomCard from '../../components/RoomCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Search, SlidersHorizontal, X } from 'lucide-react';

/* Global lookup registry mapping cataloged space parameters available for runtime query indexing */
const GLOBAL_AMENITIES_CATALOG_MATRIX = [
  'Whiteboard', 'Projector', 'Wi-Fi', 'Power Outlets', 'Quiet Zone', 'Air Conditioning'
];

export default function RoomsPage() {
  const [discoveredStudyRoomNodes, setDiscoveredStudyRoomNodes] = useState([]);
  const [isAsynchronousPipelineProcessing, setIsAsynchronousPipelineProcessing] = useState(true);
  
  /* Filtering & Search Query Parameter Aggregation Substrate State Matrix */
  const [stringSearchExpression, setStringSearchExpression] = useState('');
  const [registeredFilterAmenitiesTokens, setRegisteredFilterAmenitiesTokens] = useState([]);
  const [numericalMinimumHourlyRateBound, setNumericalMinimumHourlyRateBound] = useState('');
  const [numericalMaximumHourlyRateBound, setNumericalMaximumHourlyRateBound] = useState('');
  const [isFilterControlDrawerExpanded, setIsFilterControlDrawerExpanded] = useState(false);

  /* Side-Effect: Commit localized browser page metadata document title metrics on mount */
  useEffect(() => { 
    document.title = 'StudyNook – Available Rooms'; 
  }, []);

  /**
   * Dispatches micro-network evaluation queries to retrieve workspace node records matches.
   * Compiles reactive criteria matrix states into clean, standardized URL query vectors.
   */
  const executeSynchronizedRoomDiscoveryFetch = useCallback(async () => {
    setIsAsynchronousPipelineProcessing(true);
    
    try {
      const activeQueryParameterAssembler = new URLSearchParams();
      
      if (stringSearchExpression) {
        activeQueryParameterAssembler.append('search', stringSearchExpression);
      }
      if (registeredFilterAmenitiesTokens.length) {
        activeQueryParameterAssembler.append('amenities', registeredFilterAmenitiesTokens.join(','));
      }
      if (numericalMinimumHourlyRateBound) {
        activeQueryParameterAssembler.append('minRate', numericalMinimumHourlyRateBound);
      }
      if (numericalMaximumHourlyRateBound) {
        activeQueryParameterAssembler.append('maxRate', numericalMaximumHourlyRateBound);
      }
      
      const computedQueryStringVector = activeQueryParameterAssembler.toString() 
        ? '?' + activeQueryParameterAssembler.toString() 
        : '';
        
      const networkResolvedDatasetPayload = await getRooms(computedQueryStringVector);
      setDiscoveredStudyRoomNodes(networkResolvedDatasetPayload || []);
    } catch (infrastructureNetworkException) {
      setDiscoveredStudyRoomNodes([]);
    } finally {
      setIsAsynchronousPipelineProcessing(false);
    }
  }, [stringSearchExpression, registeredFilterAmenitiesTokens, numericalMinimumHourlyRateBound, numericalMaximumHourlyRateBound]);

  /* Execution Pipeline: Schedules input rate debouncing threshold cycles to suppress concurrent calls */
  useEffect(() => {
    const schedulingPipelineDebounceTimer = setTimeout(executeSynchronizedRoomDiscoveryFetch, 350);
    return () => clearTimeout(schedulingPipelineDebounceTimer);
  }, [executeSynchronizedRoomDiscoveryFetch]);

  /**
   * Modifies the selected array allocation parameters for targeted amenity identification strings.
   */
  const handleAmenityInclusionToggle = (targetAmenityIdentificationToken) => {
    setRegisteredFilterAmenitiesTokens((previousCollectionPool) => 
      previousCollectionPool.includes(targetAmenityIdentificationToken)
        ? previousCollectionPool.filter((individualItemToken) => individualItemToken !== targetAmenityIdentificationToken)
        : [...previousCollectionPool, targetAmenityIdentificationToken]
    );
  };

  /**
   * Resets all search entries and metric boundary forms back to initial null presets.
   */
  const purgeActiveFilteringParameters = () => {
    setStringSearchExpression('');
    setRegisteredFilterAmenitiesTokens([]);
    setNumericalMinimumHourlyRateBound('');
    setNumericalMaximumHourlyRateBound('');
  };

  const isFilterActiveCriterionDetected = !!(
    stringSearchExpression || 
    registeredFilterAmenitiesTokens.length || 
    numericalMinimumHourlyRateBound || 
    numericalMaximumHourlyRateBound
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Section Typography Overview Branding Frame Header */}
      <div className="mb-10">
        <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-widest mb-2">Browse</p>
        <h1 className="section-title mb-2">Available Study Rooms</h1>
        <p className="text-gray-500 dark:text-gray-400">Find the perfect quiet space for your study session</p>
      </div>

      {/* Control Panel Board Base: Houses input fields and visibility triggers */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          
          {/* Main Key-Value Search String Field Terminal */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text" 
              placeholder="Search rooms by name…"
              value={stringSearchExpression} 
              onChange={(nativeInputCaptureEvent) => setStringSearchExpression(nativeInputCaptureEvent.target.value)}
              className="input-field pl-10"
            />
          </div>
          
          {/* Filter Layout Presentation Toggle Action Trigger */}
          <button
            onClick={() => setIsFilterControlDrawerExpanded(!isFilterControlDrawerExpanded)}
            className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-all duration-200 ${
              isFilterControlDrawerExpanded 
                ? 'bg-primary-600 text-white border-primary-600' 
                : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-primary-400'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
            {registeredFilterAmenitiesTokens.length > 0 && (
              <span className="w-5 h-5 bg-white text-primary-600 text-xs font-bold rounded-full flex items-center justify-center">
                {registeredFilterAmenitiesTokens.length}
              </span>
            )}
          </button>
          
          {/* Context Sensitive Interactive Diagnostics Reset Pipeline Handler */}
          {isFilterActiveCriterionDetected && (
            <button 
              onClick={purgeActiveFilteringParameters} 
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20 transition-all"
            >
              <X className="w-4 h-4" /> Clear
            </button>
          )}
        </div>

        {/* Supplementary Collapsible Dynamic Options Grid Node */}
        {isFilterControlDrawerExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 space-y-4 animate-slide-up">
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2.5">Amenities</p>
              <div className="flex flex-wrap gap-2">
                {GLOBAL_AMENITIES_CATALOG_MATRIX.map((individualAmenityLabel) => (
                  <button 
                    key={individualAmenityLabel} 
                    onClick={() => handleAmenityInclusionToggle(individualAmenityLabel)}
                    className={`badge cursor-pointer transition-all duration-200 hover:scale-105 ${
                      registeredFilterAmenitiesTokens.includes(individualAmenityLabel) 
                        ? 'bg-primary-600 text-white' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/20'
                    }`}
                  >
                    {individualAmenityLabel}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Financial Multi-Range Scaled Symmetrical Sub-Form Blocks */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Min Rate ($/hr)</label>
                <input 
                  type="number" 
                  placeholder="0" 
                  value={numericalMinimumHourlyRateBound} 
                  onChange={(nativeInputCaptureEvent) => setNumericalMinimumHourlyRateBound(nativeInputCaptureEvent.target.value)} 
                  className="input-field" 
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Max Rate ($/hr)</label>
                <input 
                  type="number" 
                  placeholder="100" 
                  value={numericalMaximumHourlyRateBound} 
                  onChange={(nativeInputCaptureEvent) => setNumericalMaximumHourlyRateBound(nativeInputCaptureEvent.target.value)} 
                  className="input-field" 
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Marketplace Data Stream Outlet Base: Conditional Content Renderer */}
      {isAsynchronousPipelineProcessing ? (
        <LoadingSpinner text="Finding rooms…" />
      ) : discoveredStudyRoomNodes.length === 0 ? (
        <div className="text-center py-24">
          <Search className="w-14 h-14 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No rooms found</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Try adjusting your search or filters</p>
          <button onClick={purgeActiveFilteringParameters} className="btn-primary ripple">Clear Filters</button>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            {discoveredStudyRoomNodes.length} room{discoveredStudyRoomNodes.length !== 1 ? 's' : ''} found
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {discoveredStudyRoomNodes.map((individualRoomNodeInstance) => (
              <RoomCard key={individualRoomNodeInstance.id} room={individualRoomNodeInstance} />
            ))}
          </div>
        </>
      )}
      
    </div>
  );
}