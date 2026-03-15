import React from 'react';
import { LayoutDashboard, Plus, Settings, Users, BarChart3, Search, MoreVertical, Edit, Trash2, Star } from 'lucide-react';
import { places } from '../data/places';

export const Admin = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white hidden md:flex flex-col">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-10">
            <div className="w-8 h-8 bg-[#34E0A1] rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xl">O</span>
            </div>
            <span className="text-xl font-black tracking-tighter">Admin</span>
          </div>
          
          <nav className="space-y-2">
            <LinkItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
            <LinkItem icon={<Plus size={20} />} label="Add New Place" />
            <LinkItem icon={<Users size={20} />} label="Users" />
            <LinkItem icon={<BarChart3 size={20} />} label="Analytics" />
            <LinkItem icon={<Settings size={20} />} label="Settings" />
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-700 rounded-full"></div>
            <div>
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-xs text-gray-500">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Manage Places</h1>
            <p className="text-gray-500 font-medium">Overview of all listed hotels, restaurants, and attractions</p>
          </div>
          <button className="bg-[#34E0A1] text-black font-black px-6 py-3 rounded-xl flex items-center space-x-2 shadow-lg hover:bg-[#2bc98f] transition-all">
            <Plus size={20} />
            <span>Add New</span>
          </button>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard label="Total Places" value={places.length.toString()} color="bg-blue-500" />
          <StatCard label="Total Reviews" value="45.2k" color="bg-green-500" />
          <StatCard label="Avg. Rating" value="4.8" color="bg-yellow-500" />
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <div className="relative w-64">
              <input 
                type="text" 
                placeholder="Search places..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#34E0A1]"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-6 py-4">Place</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Rating</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {places.map(place => (
                  <tr key={place.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <img src={place.image} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <span className="font-bold text-gray-900">{place.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-gray-100 rounded text-[10px] font-black uppercase tracking-wider text-gray-600">
                        {place.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{place.location}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-[#34E0A1] font-bold">
                        <Star size={14} fill="currentColor" className="mr-1" />
                        {place.rating}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-black">
                          <Edit size={18} />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-red-500">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

const LinkItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all ${
    active ? 'bg-[#34E0A1] text-black' : 'text-gray-400 hover:text-white hover:bg-gray-900'
  }`}>
    {icon}
    <span>{label}</span>
  </button>
);

const StatCard = ({ label, value, color }: { label: string, value: string, color: string }) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">{label}</p>
    <div className="flex items-end justify-between">
      <h3 className="text-3xl font-black text-gray-900">{value}</h3>
      <div className={`w-2 h-8 rounded-full ${color}`}></div>
    </div>
  </div>
);
