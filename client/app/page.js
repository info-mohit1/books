'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getLatestRooms } from '../lib/api';
import RoomCard from '../components/RoomCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, ArrowRight, CheckCircle, Clock, BookOpen } from 'lucide-react';

export default function HomePage() {
  const [collectionOfAvailableRooms, setCollectionOfAvailableRooms] = useState([]);
  const [isEcosystemAsyncPayloadLoading, setIsEcosystemAsyncPayloadLoading] = useState(true);

  useEffect(() => {
    document.title = 'StudyNook – Home';
    const resolveRemoteWorkspacePayload = async () => {
      try {
        const structuralDatasetResult = await getLatestRooms();
        setCollectionOfAvailableRooms(structuralDatasetResult || []);
      } catch (runtimeExecutionFault) {
        console.error(runtimeExecutionFault);
      } finally {
        setIsEcosystemAsyncPayloadLoading(false);
      }
    };
    resolveRemoteWorkspacePayload();
  }, []);

  const conceptualSystemWorkflowCatalog = [
    { actionGraphic: <Search className="w-7 h-7" />, processIndex: '01', headlineText: 'Search & Browse', coreNarrative: 'Explore our curated collection of quiet study rooms.' },
    { actionGraphic: <Clock className="w-7 h-7" />, processIndex: '02', headlineText: 'Pick Your Slot', coreNarrative: 'Choose your preferred date and time slot.' },
    { actionGraphic: <CheckCircle className="w-7 h-7" />, processIndex: '03', headlineText: 'Confirm & Study', coreNarrative: 'Get instant confirmation and enjoy your study.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center">
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[#0a3d25]/80" /> {/* গাঢ় সবুজ ওভারলে */}

        <div className="relative max-w-7xl mx-auto px-6 w-full text-white">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Find Your Perfect <br />
              <span className="text-emerald-400">Study Room</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl">
              Browse and book quiet, private study rooms in your library. List your own room and earn extra income.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/rooms" className="flex items-center gap-2 bg-emerald-600 px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 transition">
                <Search className="w-5 h-5" /> Explore Rooms
              </Link>
              <Link href="/add-room" className="flex items-center gap-2 bg-white/10 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition">
                List Your Room <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Grid - ৬টি রুম দেখানোর জন্য */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-10 text-gray-900 dark:text-white">Latest Study Rooms</h2>
        {isEcosystemAsyncPayloadLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {collectionOfAvailableRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        )}
      </section>

      {/* How it Works */}
      <section className="bg-white dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {conceptualSystemWorkflowCatalog.map((step) => (
            <div key={step.processIndex} className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
                {step.actionGraphic}
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{step.headlineText}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{step.coreNarrative}</p>
            </div>
          ))}
        </div>
      </section>
      
    </div>
  );
}