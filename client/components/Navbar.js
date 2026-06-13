'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
import { Moon, Sun, BookOpen, Menu, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const { isSignedIn: isUserAuthenticatedState, user: currentSessionUserData } = useUser();
  const { theme: currentVisualThemeMode, triggerThemeSwitch: invokeAtmosphereShift } = useTheme();
  const activeBrowserPathname = usePathname();
  const [isMobileDrawerExpanded, setIsMobileDrawerExpanded] = useState(false);

  /* Compute dynamic platform endpoint linkages based on active authentication layer tokens */
  const applicationNavigationDirectories = [
    { href: '/', label: 'Home' },
    { href: '/rooms', label: 'Rooms' },
    ...(isUserAuthenticatedState ? [
      { href: '/add-room', label: 'Add Room' },
      { href: '/my-listings', label: 'My Listings' },
      { href: '/my-bookings', label: 'My Bookings' },
    ] : []),
  ];

  /**
   * Assesses the structural validation of active routes to handle aesthetic link highlights.
   * @param {string} targetDirectoryEndpoint - The absolute sub-path to cross-reference.
   * @returns {boolean} Direct match state flag.
   */
  const evaluateActivePathHighlight = (targetDirectoryEndpoint) => {
    if (targetDirectoryEndpoint === '/') {
      return activeBrowserPathname === '/';
    }
    return activeBrowserPathname.startsWith(targetDirectoryEndpoint);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Identity / Logo Architecture */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-primary-300/50 transition-shadow duration-300">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-gray-900 dark:text-white">
              Study<span className="text-primary-600">Nook</span>
            </span>
          </Link>

          {/* Large Screen Desktop Navigation Links Block */}
          <div className="hidden md:flex items-center gap-1">
            {applicationNavigationDirectories.map((individualLinkNode) => (
              <Link
                key={individualLinkNode.href}
                href={individualLinkNode.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                  ${evaluateActivePathHighlight(individualLinkNode.href)
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                  }`}
              >
                {individualLinkNode.label}
              </Link>
            ))}
          </div>

          {/* Interactive User Interface System Control Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={invokeAtmosphereShift} /* Connected securely to synchronized ThemeProvider method */
              className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hover:scale-110 active:scale-95"
              aria-label="Toggle theme"
            >
              {currentVisualThemeMode === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {isUserAuthenticatedState ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:block text-sm text-gray-600 dark:text-gray-300 font-medium">
                  {currentSessionUserData?.firstName}
                </span>
                <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: 'w-8 h-8 rounded-xl' } }} />
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <SignInButton mode="modal">
                  <button className="btn-secondary py-2 px-4 text-sm">Login</button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="btn-primary py-2 px-4 text-sm ripple">Register</button>
                </SignUpButton>
              </div>
            )}

            {/* Micro Viewport Drawer Interface Trigger Icon */}
            <button
              onClick={() => setIsMobileDrawerExpanded(!isMobileDrawerExpanded)}
              className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
            >
              {isMobileDrawerExpanded ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Dynamic Mobile Viewport Navigation Layer */}
        {isMobileDrawerExpanded && (
          <div className="md:hidden pb-4 pt-2 border-t border-gray-100 dark:border-gray-800 space-y-1 animate-slide-up">
            {applicationNavigationDirectories.map((individualLinkNode) => (
              <Link
                key={individualLinkNode.href}
                href={individualLinkNode.href}
                onClick={() => setIsMobileDrawerExpanded(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors
                  ${evaluateActivePathHighlight(individualLinkNode.href)
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
              >
                {individualLinkNode.label}
              </Link>
            ))}
            {!isUserAuthenticatedState && (
              <div className="flex gap-2 pt-2 px-4">
                <SignInButton mode="modal">
                  <button className="flex-1 btn-secondary py-2 text-sm" onClick={() => setIsMobileDrawerExpanded(false)}>Login</button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="flex-1 btn-primary py-2 text-sm ripple" onClick={() => setIsMobileDrawerExpanded(false)}>Register</button>
                </SignUpButton>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}