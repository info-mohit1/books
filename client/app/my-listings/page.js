'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@clerk/nextjs';
import toast from 'react-hot-toast';
import { getMyListings, deleteRoom } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import EditRoomModal from '../../components/EditRoomModal';
import { PlusCircle, Edit, Trash2, MapPin, Users, BookmarkCheck, AlertTriangle } from 'lucide-react';

export default function MyListingsPage() {
  const { getToken } = useAuth();
  
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRoom, setEditingRoom] = useState(null);
  const [deletingRoom, setDeletingRoom] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => { 
    document.title = 'StudyNook – My Listings'; 
    fetchListings();
  }, []);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const token = await getToken();
      const data = await getMyListings(token);
      setRooms(data || []);
    } catch (err) { 
      toast.error('Failed to load listings'); 
    } finally { 
      setLoading(false); 
    }
  };

  const handleDelete = async () => {
    if (!deletingRoom) return;
    setIsDeleting(true);
    try {
      const token = await getToken();
      await deleteRoom(deletingRoom.id, token);
      toast.success('Room deleted successfully');
      setRooms(prev => prev.filter(room => room.id !== deletingRoom.id));
      setDeletingRoom(null);
    } catch (err) {
      toast.error(err.message || 'Delete failed');
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading your listings…" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-1">Manage</p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Listings</h1>
        </div>
        <Link href="/add-room" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-700 transition flex items-center gap-2">
          <PlusCircle className="w-4 h-4" /> Add New Room
        </Link>
      </div>

      {rooms.length === 0 ? (
        <div className="text-center py-24 bg-gray-50 dark:bg-gray-800 rounded-2xl">
          <BookmarkCheck className="w-10 h-10 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No listings yet</h3>
          <p className="text-gray-500 mb-6">List your first study room and start earning</p>
          <Link href="/add-room" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl">Add Your First Room</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {rooms.map((room) => (
            <div key={room.id} className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col h-full">
              <div className="relative w-full h-48 overflow-hidden rounded-xl mb-4">
                <Image src={room.image || '/placeholder.jpg'} alt={room.name} fill className="object-cover" unoptimized />
                <div className="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-blue-700">${room.hourly_rate}/hr</div>
              </div>
              
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{room.name}</h3>
              <div className="flex gap-4 text-xs text-gray-500 mb-4">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{room.floor}</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{room.capacity} seats</span>
              </div>
              
              <div className="flex gap-2 mt-auto">
                <Link href={`/rooms/${room.id}`} className="flex-1 text-center py-2 text-sm border rounded-xl hover:bg-gray-50 dark:border-gray-600">View</Link>
                <button onClick={() => setEditingRoom(room)} className="flex-1 py-2 text-sm border rounded-xl hover:bg-blue-50 text-blue-600 flex items-center justify-center gap-1">
                  <Edit className="w-3.5 h-3.5" /> Edit
                </button>
                <button onClick={() => setDeletingRoom(room)} className="px-3 py-2 text-sm text-red-500 border border-red-200 rounded-xl hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {deletingRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl max-w-sm w-full text-center">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Delete Room?</h3>
            <p className="text-gray-500 mb-6">Are you sure you want to remove <strong>{deletingRoom.name}</strong>?</p>
            <div className="flex gap-3">
              <button onClick={() => setDeletingRoom(null)} className="flex-1 py-2 bg-gray-200 rounded-lg">Cancel</button>
              <button onClick={handleDelete} disabled={isDeleting} className="flex-1 py-2 bg-red-600 text-white rounded-lg">{isDeleting ? 'Deleting...' : 'Delete'}</button>
            </div>
          </div>
        </div>
      )}

      {editingRoom && (
        <EditRoomModal room={editingRoom} onClose={() => setEditingRoom(null)} onSuccess={() => { setEditingRoom(null); fetchListings(); }} />
      )}
    </div>
  );
}