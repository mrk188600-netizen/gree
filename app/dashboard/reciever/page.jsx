'use client';

import React, { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation'; // Uncomment for production
import { 
  LayoutGrid, 
  MapPin, 
  Clock, 
  Search, 
  Filter, 
  Menu, 
  X, 
  LogOut, 
  User, 
  Heart,
  ShoppingBag,
  Leaf,
  ChevronDown,
  Navigation,
  Loader2,
  CheckCircle
} from 'lucide-react';

// --- Mock Auth Hook ---
const useAuth = () => {
  return {
    user: { 
      name: 'Hope Shelter', 
      role: 'Receiver', 
      location: 'Downtown District',
      email: 'coordinator@hopeshelter.org' 
    },
    logout: () => console.log('Logging out...'),
  };
};

export default function ReceiverDashboard() {
  const { user, logout } = useAuth();
  
  // State
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [claimingId, setClaimingId] = useState(null); // ID of item currently being claimed

  // Mock Categories
  const categories = ['All', 'Cooked', 'Bakery', 'Produce', 'Canned', 'Dairy'];

  // Fetch Data
  useEffect(() => {
    const fetchAvailableDonations = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // --- MOCK DATA ---
        // In production: const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/donations/available`);
        const mockData = [
          {
            id: "e-101",
            title: "Veg Pulao & Curry",
            category: "Cooked",
            quantity: 30,
            unit: "plates",
            status: "available",
            expiryDate: "2025-11-27T22:00:00Z", // Expires today/soon
            donorName: "Spice Garden Restaurant",
            distanceKm: 1.2,
            createdAt: "2025-11-27T10:00:00Z",
            urgency: "high"
          },
          {
            id: "e-102",
            title: "Assorted Pastries",
            category: "Bakery",
            quantity: 15,
            unit: "boxes",
            status: "available",
            expiryDate: "2025-11-28T10:00:00Z",
            donorName: "City Bakery",
            distanceKm: 3.5,
            createdAt: "2025-11-27T08:00:00Z",
            urgency: "medium"
          },
          {
            id: "e-103",
            title: "Fresh Milk Cartons",
            category: "Dairy",
            quantity: 50,
            unit: "liters",
            status: "available",
            expiryDate: "2025-11-29T00:00:00Z",
            donorName: "Daily Fresh Mart",
            distanceKm: 0.8,
            createdAt: "2025-11-27T09:30:00Z",
            urgency: "high"
          },
          {
            id: "e-104",
            title: "Bag of Apples",
            category: "Produce",
            quantity: 20,
            unit: "kg",
            status: "available",
            expiryDate: "2025-12-05T00:00:00Z",
            donorName: "Green Grocers",
            distanceKm: 5.1,
            createdAt: "2025-11-26T14:00:00Z",
            urgency: "low"
          },
          {
            id: "e-105",
            title: "Canned Beans",
            category: "Canned",
            quantity: 100,
            unit: "cans",
            status: "available",
            expiryDate: "2026-01-01T00:00:00Z",
            donorName: "Community Pantry",
            distanceKm: 2.4,
            createdAt: "2025-11-25T11:00:00Z",
            urgency: "low"
          },
        ];
        setDonations(mockData);
      } catch (err) {
        console.error("Failed to load donations", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAvailableDonations();
  }, []);

  // Handle Claim Action
  const handleClaim = async (id) => {
    setClaimingId(id);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Remove from list locally for demo
    setDonations(prev => prev.filter(d => d.id !== id));
    setClaimingId(null);
    alert("Donation claimed successfully! View it in 'My Claims'.");
  };

  // Filter Logic
  const filteredDonations = donations.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.donorName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-800">
      
      {/* --- Sidebar (Desktop) --- */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-gray-200 flex-col fixed h-full z-20">
        <div className="p-6 flex items-center gap-2 border-b border-gray-100">
          <div className="bg-[#0F766E] p-1.5 rounded-lg">
            <Leaf className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-[#0F766E] tracking-tight">GreenChain</span>
        </div>
        
        <div className="p-4">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">Menu</div>
          <nav className="space-y-1">
            <SidebarItem icon={ShoppingBag} label="Browse Food" active />
            <SidebarItem icon={Heart} label="My Claims" badge="3" />
            <SidebarItem icon={Clock} label="History" />
            <SidebarItem icon={User} label="Profile" />
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl mb-3">
            <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate flex items-center gap-1">
                <MapPin size={10} /> {user.location}
              </p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        
        {/* Mobile Header */}
        <header className="bg-white border-b border-gray-200 lg:hidden sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <Leaf className="text-[#0F766E] w-6 h-6" />
            <span className="font-bold text-lg text-gray-800">GreenChain</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-600">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </header>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 p-4 space-y-2 sticky top-14 z-20 shadow-lg">
            <SidebarItem icon={ShoppingBag} label="Browse Food" active onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem icon={Heart} label="My Claims" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem icon={LogOut} label="Sign Out" onClick={logout} />
          </div>
        )}

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
          
          {/* Welcome & Context */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Food Available Nearby</h1>
            <p className="text-gray-500 mt-1">
              Browse and claim surplus food from donors around <span className="font-medium text-gray-800">{user.location}</span>.
            </p>
          </div>

          {/* Filters & Search Toolbar */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 mb-8 sticky top-20 lg:static z-10">
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              
              {/* Search */}
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Search food or donor..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E] transition-all"
                />
              </div>

              {/* Category Filters */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                      selectedCategory === cat 
                        ? 'bg-[#0F766E] text-white shadow-md shadow-teal-700/10' 
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Listings Grid */}
          {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1,2,3,4].map(i => (
                  <div key={i} className="bg-white h-80 rounded-2xl shadow-sm animate-pulse border border-gray-100">
                    <div className="h-40 bg-gray-200 rounded-t-2xl"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
             </div>
          ) : filteredDonations.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
              <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-gray-400 w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">No food found</h3>
              <p className="text-gray-500">Try adjusting your filters or search area.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDonations.map((item) => (
                <DonationCard 
                  key={item.id} 
                  item={item} 
                  onClaim={handleClaim} 
                  isClaiming={claimingId === item.id}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// --- Components ---

function SidebarItem({ icon: Icon, label, active, badge, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all ${
        active 
          ? 'bg-[#0F766E] text-white shadow-md shadow-teal-700/20' 
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} />
        {label}
      </div>
      {badge && (
        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
          {badge}
        </span>
      )}
    </button>
  );
}

function DonationCard({ item, onClaim, isClaiming }) {
  // Logic to determine color based on category/urgency
  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'Cooked': return 'bg-orange-100 text-orange-700';
      case 'Produce': return 'bg-green-100 text-green-700';
      case 'Dairy': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const isUrgent = item.urgency === 'high';

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
      
      {/* Visual Header */}
      <div className={`h-32 ${isUrgent ? 'bg-red-50' : 'bg-gray-50'} relative p-4 flex items-start justify-between`}>
        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${getCategoryColor(item.category)}`}>
          {item.category}
        </span>
        <div className="flex items-center gap-1 bg-white/80 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-gray-700 shadow-sm">
           <Navigation size={12} className="text-[#0F766E]" />
           {item.distanceKm} km
        </div>
        
        {/* Placeholder Icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
           {item.category === 'Cooked' && <span className="text-4xl">🍲</span>}
           {item.category === 'Bakery' && <span className="text-4xl">🥐</span>}
           {item.category === 'Produce' && <span className="text-4xl">🥬</span>}
           {item.category === 'Dairy' && <span className="text-4xl">🥛</span>}
           {item.category === 'Canned' && <span className="text-4xl">🥫</span>}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{item.title}</h3>
        <p className="text-sm text-gray-500 mb-4">{item.donorName}</p>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-gray-50 p-2 rounded-lg text-center">
            <span className="block text-xs text-gray-400 uppercase font-bold">Quantity</span>
            <span className="font-bold text-gray-800">{item.quantity} {item.unit}</span>
          </div>
           <div className={`p-2 rounded-lg text-center ${isUrgent ? 'bg-red-50 text-red-700' : 'bg-gray-50 text-gray-800'}`}>
            <span className="block text-xs opacity-70 uppercase font-bold">Expires</span>
            <span className="font-bold text-sm">
               {new Date(item.expiryDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
          </div>
        </div>

        <button 
          onClick={() => onClaim(item.id)}
          disabled={isClaiming}
          className="mt-auto w-full py-3 rounded-xl font-bold bg-[#0F766E] hover:bg-[#0d645d] text-white flex items-center justify-center gap-2 shadow-lg shadow-teal-700/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isClaiming ? (
            <>
              <Loader2 className="animate-spin" size={18} /> Processing...
            </>
          ) : (
            <>
              Claim Now
            </>
          )}
        </button>
      </div>
    </div>
  );
}