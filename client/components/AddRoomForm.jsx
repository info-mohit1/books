'use client';
import { useState } from 'react';
import { useUser } from '@clerk/nextjs';

export default function AddRoomForm() {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '', description: '', image: '', floor: '', capacity: '', hourly_rate: '', amenities: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...formData,
      capacity: parseInt(formData.capacity),
      hourly_rate: parseFloat(formData.hourly_rate),
      amenities: formData.amenities.split(',').map(a => a.trim()),
      owner_name: user?.fullName || 'Guest',
      owner_email: user?.primaryEmailAddress?.emailAddress || 'guest@example.com'
    };

    try {
      const res = await fetch('http://localhost:5000/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert('Room added successfully!');
        setFormData({ name: '', description: '', image: '', floor: '', capacity: '', hourly_rate: '', amenities: '' });
      } else {
        alert('Failed to add room.');
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-gray-800 p-8 rounded-2xl shadow-xl text-white">
      <h2 className="text-2xl font-bold mb-6">Add New Study Room</h2>
      <input type="text" placeholder="Room Name" className="w-full p-3 mb-4 bg-gray-700 rounded border border-gray-600" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
      <input type="text" placeholder="Image URL" className="w-full p-3 mb-4 bg-gray-700 rounded border border-gray-600" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} required />
      <div className="grid grid-cols-2 gap-4">
        <input type="number" placeholder="Capacity" className="p-3 mb-4 bg-gray-700 rounded" value={formData.capacity} onChange={(e) => setFormData({...formData, capacity: e.target.value})} required />
        <input type="number" placeholder="Rate ($/hr)" className="p-3 mb-4 bg-gray-700 rounded" value={formData.hourly_rate} onChange={(e) => setFormData({...formData, hourly_rate: e.target.value})} required />
      </div>
      <input type="text" placeholder="Amenities (e.g., Wi-Fi, AC, Projector)" className="w-full p-3 mb-4 bg-gray-700 rounded" value={formData.amenities} onChange={(e) => setFormData({...formData, amenities: e.target.value})} />
      <textarea placeholder="Room Description" className="w-full p-3 mb-4 bg-gray-700 rounded h-24" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
      <button disabled={loading} className="w-full bg-green-600 p-3 rounded-xl font-bold hover:bg-green-500 transition">{loading ? 'Submitting...' : 'Publish Room'}</button>
    </form>
  );
}