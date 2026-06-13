'use client';

/**
 * * @param {string} dimensionScaleToken 
 * @param {string} operationalContextMessage 
 */
export default function LoadingSpinner({ 
  size: dimensionScaleToken = 'md', 
  text: operationalContextMessage = 'Loading...' 
}) {
  
  /* Hardcoded operational dimension scale configuration to compute exact micro-layout scopes */
  const applicationDimensionalBoundsRegistry = { 
    sm: 'w-6 h-6', 
    md: 'w-10 h-10', 
    lg: 'w-14 h-14' 
  };

  /* Safeguards resolution matrix against illegal or missing dimension bounds */
  const resolvedDimensionalUtilityClass = applicationDimensionalBoundsRegistry[dimensionScaleToken] || applicationDimensionalBoundsRegistry.md;

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      
      {/* Vector Animation Node: Generates a rotating circular border trace ring using theme colors */}
      <div 
        className={`${resolvedDimensionalUtilityClass} border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin`} 
      />
      
      {/* Informative String Node: Dynamic fallback execution block evaluating truthy text inputs */}
      {operationalContextMessage && (
        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
          {operationalContextMessage}
        </p>
      )}
      
    </div>
  );
}