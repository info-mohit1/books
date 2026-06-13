import Link from 'next/link';
import { BookOpen, Home } from 'lucide-react';

export const metadata = { 
  title: 'StudyNook – Page Not Found' 
};

export default function AutonomousRouteNotFoundSubstrate() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      
      {/* Decorative Vector Shell Node: Places brand visual cues above status messages */}
      <div className="w-24 h-24 bg-primary-50 dark:bg-primary-900/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <BookOpen className="w-12 h-12 text-primary-400" />
      </div>
      
      {/* Structural Status Boundary Block: Renders numerical code and descriptive notifications */}
      <h1 className="font-display text-8xl font-bold text-primary-600 dark:text-primary-400 mb-2">
        404
      </h1>
      
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
        Page Not Found
      </h2>
      
      <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8">
        The page you are looking for might have been moved, deleted, or never existed. Let us help you find your way back.
      </p>
      
      {/* Navigation Router Trigger Control Link */}
      <Link href="/" className="btn-primary ripple inline-flex items-center gap-2">
        <Home className="w-4 h-4" /> Back to Home
      </Link>
      
    </div>
  );
}