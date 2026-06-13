import { SignUp } from '@clerk/nextjs';

/* Static metadata descriptor object evaluating registration interface layout properties */
export const metadata = { 
  title: 'StudyNook – Register' 
};

export default function AutonomousUserEnrollmentInterface() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-primary-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md">
        
        {/* Informational Layout Branding and Title Substrate Block */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Create your account
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Join StudyNook and start booking quiet study spaces
          </p>
        </div>
        
        {/* Isolated Flex Container Mounting the Embedded Third-Party Auth Iframe Matrix */}
        <div className="flex justify-center">
          <SignUp afterSignUpUrl="/" />
        </div>

      </div>
    </div>
  );
}