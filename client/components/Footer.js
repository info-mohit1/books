'use client';

import Link from 'next/link';
import { BookOpen, Mail, Phone, Facebook, Linkedin, Instagram } from 'lucide-react';

/* Isolated functional vector rendering node for custom branded platform graphics */
const BrandTwitterXVectorGraphic = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.745l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Footer() {
  
  /* Core ecosystem registry holding social linkage targets and metadata objects */
  const centralizedSocialSyndicateMatrix = [
    { componentIcon: <Facebook className="w-4 h-4" />, dynamicRouteUrl: '#', accessibilityLabel: 'Facebook' },
    { componentIcon: <BrandTwitterXVectorGraphic />, dynamicRouteUrl: '#', accessibilityLabel: 'X (Twitter)' },
    { componentIcon: <Linkedin className="w-4 h-4" />, dynamicRouteUrl: '#', accessibilityLabel: 'LinkedIn' },
    { componentIcon: <Instagram className="w-4 h-4" />, dynamicRouteUrl: '#', accessibilityLabel: 'Instagram' },
  ];

  /* Structural directory map supplying essential client interaction route records */
  const primaryQuickNavigationPointers = [
    { targetPath: '/', interfaceText: 'Home' },
    { targetPath: '/rooms', interfaceText: 'All Rooms' },
    { targetPath: '/add-room', interfaceText: 'List a Room' },
    { targetPath: '/my-bookings', interfaceText: 'My Bookings' },
  ];

  /* Dynamic chronological instance calculation targeting cross-platform synchronization bounds */
  const activeChronologicalCalendarYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          
          {/* Identity Container Layer: Brand Logo and Institutional Statement */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Study<span className="text-primary-400">Nook</span>
              </span>
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Your dedicated platform for discovering and booking quiet study spaces. Focus better, study smarter.
            </p>
            
            <div className="flex items-center gap-3 mt-5">
              {centralizedSocialSyndicateMatrix.map((individualSocialNode) => (
                <a
                  key={individualSocialNode.accessibilityLabel}
                  href={individualSocialNode.dynamicRouteUrl}
                  aria-label={individualSocialNode.accessibilityLabel}
                  className="w-9 h-9 rounded-xl bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  {individualSocialNode.componentIcon}
                </a>
              ))}
            </div>
          </div>

          {/* Directory Navigation Column: Structural Application Shortcuts */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {primaryQuickNavigationPointers.map((individualNavigationNode) => (
                <li key={individualNavigationNode.targetPath}>
                  <Link 
                    href={individualNavigationNode.targetPath} 
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {individualNavigationNode.interfaceText}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Communication Gateways Module: Inbound Channels */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <a href="mailto:hello@studynook.io" className="hover:text-primary-400 transition-colors">
                  hello@studynook.io
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <a href="tel:+18005550100" className="hover:text-primary-400 transition-colors">
                  +1 (800) 555-0100
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Global Footer Substrate: Legal Metadata and Copyright Claims */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            © {activeChronologicalCalendarYear} StudyNook. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Built with ❤️ for better studying
          </p>
        </div>
        
      </div>
    </footer>
  );
}