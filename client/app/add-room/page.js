'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@clerk/nextjs';
import toast from 'react-hot-toast';
import { createRoom } from '../../lib/api';
import { PlusCircle, Image as ImgIcon, MapPin, Users, DollarSign } from 'lucide-react';

// Amenities list for checkboxes
const AVAILABLE_AMENITIES = ['Whiteboard', 'Projector', 'Wi-Fi', 'Power Outlets', 'Quiet Zone', 'Air Conditioning'];

// Placeholder images for easy selection
const STOCK_IMAGES = [
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
  'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800',
  'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800',
];

export default function AddRoomPage() {
  const router = useRouter();
  const { getToken } = useAuth();
  const { user } = useUser();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', 
    description: '', 
    image: '', 
    floor: '', 
    capacity: '', 
    hourly_rate: '', 
    amenities: [] 
  });

  useEffect(() => { 
    document.title = 'StudyNook – Add Room'; 
  }, []);

  // Amenity selection handler
  const toggleAmenity = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity) 
        ? prev.amenities.filter(item => item !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simple validation check
    if (!formData.name || !formData.description || !formData.floor || !formData.capacity || !formData.hourly_rate) {
      return toast.error('Please fill in all required fields');
    }

    setLoading(true);
    try {
      const token = await getToken();
      
      // Sending data to backend
      await createRoom({
        ...formData,
        capacity: parseInt(formData.capacity, 10),
        hourly_rate: parseFloat(formData.hourly_rate),
        owner_name: user?.fullName || 'User',
        owner_email: user?.primaryEmailAddress?.emailAddress || '',
      }, token);

      toast.success('Room added successfully!');
      router.push('/my-listings'); // Or redirect to where you want
    } catch (err) {
      toast.error(err.message || 'Failed to add room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Add a Study Room</h1>
        <p className="text-gray-400">Fill in the details to list your study room on StudyNook.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-2xl space-y-6 shadow-xl">
        {/* Room Name Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Room Name *</label>
          <input 
            type="text" 
            value={formData.name} 
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))} 
            className="w-full p-3 bg-gray-700 rounded text-white border border-gray-600 focus:border-blue-500 outline-none" 
            placeholder="e.g. Quiet Zone A"
            required 
          />
        </div>

        {/* Description Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Description *</label>
          <textarea 
            value={formData.description} 
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))} 
            className="w-full p-3 bg-gray-700 rounded text-white border border-gray-600 focus:border-blue-500 outline-none" 
            rows={4} 
            placeholder="Write details about your room..."
            required 
          />
        </div>

        {/* Image URL Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5"><ImgIcon className="w-4 h-4 inline mr-1" />Image URL</label>
          <input 
            type="url" 
            value={formData.image} 
            onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))} 
            className="w-full p-3 bg-gray-700 rounded text-white border border-gray-600 focus:border-blue-500 outline-none" 
            placeholder="https://example.com/image.jpg"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {STOCK_IMAGES.map((url, i) => (
              <button 
                key={i} 
                type="button" 
                onClick={() => setFormData(prev => ({ ...prev, image: url }))} 
                className="text-xs px-3 py-1.5 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                Sample {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Inputs for Floor, Capacity, Rate */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Floor *</label>
            <input type="text" placeholder="e.g. 2nd" value={formData.floor} onChange={(e) => setFormData(prev => ({ ...prev, floor: e.target.value }))} className="w-full p-3 bg-gray-700 rounded text-white border border-gray-600 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Capacity *</label>
            <input type="number" placeholder="e.g. 5" value={formData.capacity} onChange={(e) => setFormData(prev => ({ ...prev, capacity: e.target.value }))} className="w-full p-3 bg-gray-700 rounded text-white border border-gray-600 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Rate ($/hr) *</label>
            <input type="number" placeholder="e.g. 10" value={formData.hourly_rate} onChange={(e) => setFormData(prev => ({ ...prev, hourly_rate: e.target.value }))} className="w-full p-3 bg-gray-700 rounded text-white border border-gray-600 outline-none" required />
          </div>
        </div>

        {/* Amenities Checklist */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">Amenities</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {AVAILABLE_AMENITIES.map((amenity) => (
              <label key={amenity} className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer ${formData.amenities.includes(amenity) ? 'bg-blue-900 border-blue-500' : 'bg-gray-700 border-gray-600'}`}>
                <input type="checkbox" checked={formData.amenities.includes(amenity)} onChange={() => toggleAmenity(amenity)} />
                <span className="text-sm text-white">{amenity}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={loading} 
          className="w-full bg-blue-600 py-4 rounded-xl text-white font-bold text-lg hover:bg-blue-700 transition"
        >
          {loading ? 'Adding Room...' : 'Add Room'}
        </button>
      </form>
    </div>
  );
}