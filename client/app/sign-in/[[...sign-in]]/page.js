import { SignIn } from '@clerk/nextjs';

/* Static metadata descriptor object evaluating login interface layout properties */
export const metadata = { 
  title: 'StudyNook – Login' 
};

export default function AutonomousUserValidationInterface() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-primary-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md">
        
        {/* Informational Layout Branding and Entry Substrate Block */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Sign in to manage your bookings and listings
          </p>
        </div>
        
        {/* Isolated Flex Container Mounting the Embedded Third-Party Verification Matrix */}
        <div className="flex justify-center">
          <SignIn afterSignInUrl="/" />
        </div>

      </div>
    </div>
  );
}