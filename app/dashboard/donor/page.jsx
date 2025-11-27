'use client';

import React, { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation'; // Uncomment for production
import { 
  LayoutDashboard, 
  Plus, 
  Package, 
  Clock, 
  CheckCircle, 
  MapPin, 
  Search, 
  Filter, 
  MoreVertical, 
  LogOut, 
  User, 
  Menu,
  X,
  ChevronRight,
  Leaf,
  AlertCircle
} from 'lucide-react';

// --- Mock Auth Hook (Replace with real context in production) ---
const useAuth = () => {
  return {
    user: { name: 'Fresh Foods Market', role: 'Donor', email: 'contact@freshfoods.com' },
    token: 'mock-jwt-token',
    logout: () => console.log('Logging out...'),
  };
};

export default function DonorDashboard() {
  // const router = useRouter(); // Uncomment for production
  const { user, token, logout } = useAuth();
  
  // State
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all'); // all, available, active (claimed/picked), completed
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fetch Data
  useEffect(() => {
    const fetchDonations = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // --- REAL API CALL (Uncomment in production) ---
        /*
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/donations?mine=true`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch donations');
        const data = await response.json();
        setDonations(data);
        */

        // --- MOCK DATA ---
        const mockData = [
          {
            id: "d-001",
            title: "Surplus Sourdough Bread",
            category: "Bakery",
            quantity: 15,
            unit: "loaves",
            status: "available",
            expiryDate: "2025-11-28",
            createdAt: "2025-11-27T08:30:00Z",
            claimsCount: 0
          },
          {
            id: "d-002",
            title: "Mixed Vegetable Curry",
            category: "Cooked",
            quantity: 40,
            unit: "servings",
            status: "claimed",
            expiryDate: "2025-11-27",
            createdAt: "2025-11-27T10:15:00Z",
            claimsCount: 1
          },
          {
            id: "d-003",
            title: "Crate of Apples",
            category: "Produce",
            quantity: 10,
            unit: "kg",
            status: "delivered",
            expiryDate: "2025-12-05",
            createdAt: "2025-11-20T14:00:00Z",
            claimsCount: 1
          },
          {
            id: "d-004",
            title: "Canned Beans",
            category: "Canned Goods",
            quantity: 25,
            unit: "cans",
            status: "picked",
            expiryDate: "2026-01-01",
            createdAt: "2025-11-25T09:00:00Z",
            claimsCount: 1
          }
        ];
        setDonations(mockData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, [token]);

  // Derived Stats
  const stats = {
    total: donations.length,
    active: donations.filter(d => ['available', 'claimed', 'picked'].includes(d.status)).length,
    completed: donations.filter(d => d.status === 'delivered').length,
    impact: donations.reduce((acc, curr) => acc + (curr.status === 'delivered' ? curr.quantity : 0), 0)
  };

  // Filter Logic
  const filteredDonations = donations.filter(d => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'active') return ['claimed', 'picked'].includes(d.status);
    return d.status === filterStatus;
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
        
        <nav className="flex-1 p-4 space-y-1">
          <SidebarItem icon={LayoutDashboard} label="Overview" active />
          <SidebarItem icon={Package} label="My Donations" />
          <SidebarItem icon={Clock} label="History" />
          <SidebarItem icon={User} label="Profile" />
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl mb-3">
            <div className="w-8 h-8 rounded-full bg-[#D1FAE5] text-[#0F766E] flex items-center justify-center font-bold text-sm">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.role}</p>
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
            <SidebarItem icon={LayoutDashboard} label="Overview" active onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem icon={Package} label="My Donations" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem icon={Clock} label="History" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem icon={LogOut} label="Sign Out" onClick={logout} />
          </div>
        )}

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-500 text-sm mt-1">Manage your contributions and track your impact.</p>
            </div>
            <button className="bg-[#0F766E] hover:bg-[#0d645d] text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-lg shadow-teal-700/20 transition-all active:scale-95">
              <Plus size={20} /> New Donation
            </button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard 
              label="Active Donations" 
              value={stats.active} 
              icon={Package} 
              color="text-blue-600" 
              bg="bg-blue-50" 
            />
            <StatCard 
              label="Meals/Items Provided" 
              value={stats.impact} 
              icon={Leaf} 
              color="text-[#0F766E]" 
              bg="bg-[#D1FAE5]" 
              suffix=" units"
            />
            <StatCard 
              label="Completed Deliveries" 
              value={stats.completed} 
              icon={CheckCircle} 
              color="text-green-600" 
              bg="bg-green-50" 
            />
            <StatCard 
              label="Total Listings" 
              value={stats.total} 
              icon={LayoutDashboard} 
              color="text-purple-600" 
              bg="bg-purple-50" 
            />
          </div>

          {/* Donations List Section */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            
            {/* Filter Tabs */}
            <div className="border-b border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
                <FilterTab label="All" active={filterStatus === 'all'} onClick={() => setFilterStatus('all')} />
                <FilterTab label="Available" active={filterStatus === 'available'} onClick={() => setFilterStatus('available')} />
                <FilterTab label="In Progress" active={filterStatus === 'active'} onClick={() => setFilterStatus('active')} />
                <FilterTab label="Completed" active={filterStatus === 'delivered'} onClick={() => setFilterStatus('delivered')} />
              </div>
              
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search donations..." 
                  className="w-full sm:w-64 pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 focus:border-[#0F766E]"
                />
              </div>
            </div>

            {/* Content State Handling */}
            {loading ? (
              <div className="p-12 text-center text-gray-500">
                <div className="animate-spin w-8 h-8 border-4 border-[#0F766E] border-t-transparent rounded-full mx-auto mb-4"></div>
                Loading your donations...
              </div>
            ) : error ? (
              <div className="p-8 text-center text-red-500 bg-red-50 flex flex-col items-center">
                <AlertCircle size={32} className="mb-2" />
                <p>{error}</p>
                <button onClick={() => window.location.reload()} className="mt-4 text-sm underline">Try Again</button>
              </div>
            ) : filteredDonations.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="text-gray-400 w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No donations found</h3>
                <p className="text-sm mt-1">Try changing filters or add a new donation.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {/* Desktop Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50/50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <div className="col-span-4">Item Details</div>
                  <div className="col-span-2">Quantity</div>
                  <div className="col-span-2">Status</div>
                  <div className="col-span-3">Expiry</div>
                  <div className="col-span-1 text-right">Actions</div>
                </div>

                {/* Rows */}
                {filteredDonations.map((item) => (
                  <DonationRow key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

// --- Sub-Components ---

function SidebarItem({ icon: Icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
        active 
          ? 'bg-[#0F766E] text-white shadow-md shadow-teal-700/20' 
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <Icon size={20} />
      {label}
    </button>
  );
}

function StatCard({ label, value, icon: Icon, color, bg, suffix = '' }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between hover:shadow-md transition-shadow">
      <div>
        <p className="text-gray-500 text-xs font-medium uppercase tracking-wide mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}{suffix}</h3>
      </div>
      <div className={`p-3 rounded-xl ${bg} ${color}`}>
        <Icon size={24} />
      </div>
    </div>
  );
}

function FilterTab({ label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
        active 
          ? 'bg-gray-900 text-white' 
          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
      }`}
    >
      {label}
    </button>
  );
}

function DonationRow({ item }) {
  // Status Styling Helper
  const getStatusStyle = (status) => {
    switch (status) {
      case 'available': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'claimed': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'picked': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'delivered': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="group md:grid md:grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50 transition-colors">
      
      {/* Mobile View: Top Row */}
      <div className="col-span-4 flex items-start gap-4 mb-2 md:mb-0">
        <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-2xl shrink-0">
          {item.category === 'Bakery' ? '🍞' : item.category === 'Cooked' ? '🍲' : item.category === 'Produce' ? '🍎' : '📦'}
        </div>
        <div>
          <h4 className="font-bold text-gray-900">{item.title}</h4>
          <p className="text-xs text-gray-500">{item.category} • Posted {new Date(item.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="col-span-2 text-sm font-medium text-gray-700 mb-2 md:mb-0 flex items-center gap-2 md:block">
        <span className="md:hidden text-gray-500 font-normal">Qty:</span>
        {item.quantity} {item.unit}
      </div>

      <div className="col-span-2 mb-2 md:mb-0">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusStyle(item.status)} capitalize`}>
          {item.status}
        </span>
      </div>

      <div className="col-span-3 text-sm text-gray-500 flex items-center gap-1 mb-2 md:mb-0">
         <Clock size={14} /> Expires {new Date(item.expiryDate).toLocaleDateString()}
      </div>

      <div className="col-span-1 text-right flex justify-end">
        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}