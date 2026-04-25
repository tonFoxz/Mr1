/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Star, 
  MapPin, 
  Share2, 
  Heart, 
  Waves, 
  Activity, 
  Wifi, 
  Droplets, 
  Umbrella, 
  Info,
  CircleCheck,
  ChevronDown,
  Globe,
  Instagram,
  Facebook,
  Twitter,
  User,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function App() {
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] = useState<any>(null);

  const AdultIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-900">
      <path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 20C6 17.7909 7.79086 16 10 16H14C16.2091 16 18 17.7909 18 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const ChildIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-900">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a3 3 0 0 1 3 3" />
      <line x1="8" y1="11" x2="8.01" y2="11" strokeWidth="3" />
      <line x1="16" y1="11" x2="16.01" y2="11" strokeWidth="3" />
      <path d="M8 15a4 4 0 0 0 8 0" fill="currentColor" />
    </svg>
  );

  const PoolIcon = () => (
    <svg width="24" height="21" viewBox="0 0 24 21" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 21V18.6667C0.738889 18.6667 1.29306 18.4722 1.6625 18.0833C2.03194 17.6944 2.76111 17.5 3.85 17.5C4.93889 17.5 5.6875 17.6944 6.09583 18.0833C6.50417 18.4722 7.05833 18.6667 7.75833 18.6667C8.45833 18.6667 9.0125 18.4722 9.42083 18.0833C9.82917 17.6944 10.5778 17.5 11.6667 17.5C12.7556 17.5 13.5042 17.6944 13.9125 18.0833C14.3208 18.4722 14.875 18.6667 15.575 18.6667C16.275 18.6667 16.8292 18.4722 17.2375 18.0833C17.6458 17.6944 18.3944 17.5 19.4833 17.5C20.5722 17.5 21.3014 17.6944 21.6708 18.0833C22.0403 18.4722 22.5944 18.6667 23.3333 18.6667V21C22.1861 21 21.4326 20.8056 21.0729 20.4167C20.7132 20.0278 20.1833 19.8333 19.4833 19.8333C18.7833 19.8333 18.2292 20.0278 17.8208 20.4167C17.4125 20.8056 16.6639 21 15.575 21C14.4861 21 13.7375 20.8056 13.3292 20.4167C12.9208 20.0278 12.3667 19.8333 11.6667 19.8333C10.9667 19.8333 10.4125 20.0278 10.0042 20.4167C9.59583 20.8056 8.84722 21 7.75833 21C6.66944 21 5.92083 20.8056 5.5125 20.4167C5.10417 20.0278 4.55 19.8333 3.85 19.8333C3.15 19.8333 2.62014 20.0278 2.26042 20.4167C1.90069 20.8056 1.14722 21 0 21ZM0 15.75V13.4167C0.738889 13.4167 1.29306 13.2222 1.6625 12.8333C2.03194 12.4444 2.76111 12.25 3.85 12.25C4.93889 12.25 5.69236 12.4444 6.11042 12.8333C6.52847 13.2222 7.07778 13.4167 7.75833 13.4167C8.45833 13.4167 9.0125 13.2222 9.42083 12.8333C9.82917 12.4444 10.5778 12.25 11.6667 12.25C12.7556 12.25 13.5042 12.4444 13.9125 12.8333C14.3208 13.2222 14.875 13.4167 15.575 13.4167C16.275 13.4167 16.8292 13.2222 17.2375 12.8333C17.6458 12.4444 18.3944 12.25 19.4833 12.25C20.5722 12.25 21.3014 12.4444 21.6708 12.8333C22.0403 13.2222 22.5944 13.4167 23.3333 13.4167V15.75C22.1861 15.75 21.4326 15.5556 21.0729 15.1667C20.7132 14.7778 20.1833 14.5833 19.4833 14.5833C18.7833 14.5833 18.2438 14.7778 17.8646 15.1667C17.4854 15.5556 16.7222 15.75 15.575 15.75C14.4667 15.75 13.7132 15.5556 13.3146 15.1667C12.916 14.7778 12.3667 14.5833 11.6667 14.5833C10.9278 14.5833 10.3785 14.7778 10.0188 15.1667C9.65903 15.5556 8.90556 15.75 7.75833 15.75C6.61111 15.75 5.84792 15.5556 5.46875 15.1667C5.08958 14.7778 4.55 14.5833 3.85 14.5833C3.15 14.5833 2.62014 14.7778 2.26042 15.1667C1.90069 15.5556 1.14722 15.75 0 15.75ZM5.71667 9.8L9.59583 5.92083L8.42917 4.75417C7.7875 4.1125 7.10694 3.64583 6.3875 3.35417C5.66806 3.0625 4.78333 2.91667 3.73333 2.91667V0C5.19167 0 6.39722 0.160417 7.35 0.48125C8.30278 0.802083 9.23611 1.41944 10.15 2.33333L17.6167 9.8C17.2861 10.0139 16.9653 10.184 16.6542 10.3104C16.3431 10.4368 15.9833 10.5 15.575 10.5C14.875 10.5 14.3208 10.3056 13.9125 9.91667C13.5042 9.52778 12.7556 9.33333 11.6667 9.33333C10.5778 9.33333 9.82917 9.52778 9.42083 9.91667C9.0125 10.3056 8.45833 10.5 7.75833 10.5C7.35 10.5 6.99028 10.4368 6.67917 10.3104C6.36806 10.184 6.04722 10.0139 5.71667 9.8ZM17.15 0C17.9667 0 18.6569 0.286806 19.2208 0.860417C19.7847 1.43403 20.0667 2.11944 20.0667 2.91667C20.0667 3.73333 19.7847 4.42361 19.2208 4.9875C18.6569 5.55139 17.9667 5.83333 17.15 5.83333C16.3333 5.83333 15.6431 5.55139 15.0792 4.9875C14.5153 4.42361 14.2333 3.73333 14.2333 2.91667C14.2333 2.11944 14.5153 1.43403 15.0792 0.860417C15.6431 0.286806 16.3333 0 17.15 0Z" fill="#005CBD"/>
    </svg>
  );

  const CustomStarIcon = ({ filled }: { filled: boolean }) => (
    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px]">
      <path 
        d={filled 
          ? "M3.1875 15.8333L4.54167 9.97917L0 6.04167L6 5.52083L8.33333 0L10.6667 5.52083L16.6667 6.04167L12.125 9.97917L13.4792 15.8333L8.33333 12.7292L3.1875 15.8333Z" 
          : "M5.70833 12.3542L8.33333 10.7708L10.9583 12.375L10.2708 9.375L12.5833 7.375L9.54167 7.10417L8.33333 4.27083L7.125 7.08333L4.08333 7.35417L6.39583 9.375L5.70833 12.3542ZM3.1875 15.8333L4.54167 9.97917L0 6.04167L6 5.52083L8.33333 0L10.6667 5.52083L16.6667 6.04167L12.125 9.97917L13.4792 15.8333L8.33333 12.7292L3.1875 15.8333Z"
        } 
        fill="#FACC15" 
      />
    </svg>
  );

  const amenities = [
    { icon: <PoolIcon />, label: "3 Outdoor Pools" },
    { icon: <PoolIcon />, label: "Full-service Spa" },
    { icon: <PoolIcon />, label: "5 Restaurants" },
    { icon: <PoolIcon />, label: "Gym & Fitness" },
    { icon: <PoolIcon />, label: "Free High-speed Wi-Fi" },
    { icon: <PoolIcon />, label: "Private Beach" },
  ];

  const rooms = [
    {
      name: "Presidential Sea Front Suite",
      details: "85m² • Panoramic Sea View • Infinity Pool Access",
      sleeps: 4,
      offer: "LIMITED TIME OFFER",
      price: 862,
      oldPrice: 1295,
      options: ["Free Airport Transfer", "All-Inclusive Premium"],
      availability: "Only 1 room left!",
      color: "bg-red-600",
      image: "7.jpg",
      description: "Our crown jewel. This expansive suite offers direct access to a private beachfront and your own infinity pool. Perfect for families or groups seeking the ultimate privacy and luxury."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-10">
            <h1 
              className="text-[28px] font-black text-[#2563EB] tracking-tighter cursor-pointer" 
              onClick={() => navigate('/')}
            >
              T-Goda
            </h1>
            <nav className="hidden md:flex gap-8 items-center h-full">
              <div className="relative pt-0.5">
                <a href="#" className="text-[15px] font-bold text-[#2563EB]">Hotels</a>
                <div className="absolute -bottom-[1px] left-0 right-0 h-[2.5px] bg-[#005cbd] rounded-full" />
              </div>
              <a href="#" className="text-[15px] font-bold text-[#4a4a4a] hover:text-[#005cbd] transition-colors">Flights</a>
              <a href="#" className="text-[15px] font-bold text-[#4a4a4a] hover:text-[#005cbd] transition-colors">Bundles</a>
              <a href="#" className="text-[15px] font-bold text-[#4a4a4a] hover:text-[#005cbd] transition-colors">Activities</a>
            </nav>
          </div>
          <div className="flex items-center gap-9">
            <button className="text-[15px] font-bold text-[#4a4a4a] hover:text-gray-900 transition-colors">Sign In</button>
            <button className="bg-[#005cbd] text-white px-7 py-2.5 rounded-xl text-[15px] font-bold hover:bg-[#004a99] transition-all shadow-sm active:scale-95">Create Account</button>
          </div>
        </div>
        <div className="h-[2px] bg-[#1cb06c] w-full" />
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2.5 text-[15px] font-sans mb-8">
          <span className="text-[#6b7280] font-normal hover:underline cursor-pointer">Home</span>
          <span className="text-[#6b7280]">›</span>
          <span className="text-[#6b7280] font-normal hover:underline cursor-pointer">Greece</span>
          <span className="text-[#6b7280]">›</span>
          <span className="text-[#6b7280] font-normal hover:underline cursor-pointer">Crete Hotels</span>
          <span className="text-[#6b7280]">›</span>
          <span className="font-bold text-[#1a1a1a]">Grand Azure Resort & Spa</span>
        </nav>

        {/* Hero Info */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="flex items-center gap-3.5 mb-5 space-x-1">
              <div className="flex text-[#facc15] gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <CustomStarIcon key={i} filled={true} />
                ))}
              </div>
              <span className="bg-[#005cbd] text-white text-[13px] font-bold px-3 py-1.5 rounded-[4px] tracking-tight leading-none">RESORT</span>
            </div>
            <h2 className="text-[24px] font-medium text-[#1a1a1a] mb-3.5 tracking-tight font-sans">Grand Azure Resort & Spa, Elounda</h2>
            <div className="flex items-center gap-2.5 text-[15px] text-[#4b5563] font-sans">
              <div className="flex items-center justify-center">
                <MapPin className="w-[18px] h-[18px] text-[#005cbd] fill-[#005cbd]/10" />
              </div>
              <span className="tracking-tight">Elounda Bay, Crete, 72053, Greece</span>
              <button className="text-[#005cbd] font-bold text-[16px] hover:underline ml-1">Show on map</button>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 text-sm font-medium hover:bg-gray-50">
              <Share2 className="w-4 h-4" /> Share
            </button>
            <button className="flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 text-sm font-medium hover:bg-gray-50">
              <Heart className="w-4 h-4" /> Save
            </button>
            <button className="bg-[#cc2d56] text-white px-8 py-2 rounded-md text-sm font-medium hover:bg-[#b0264a] shadow-sm">Book Now</button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#f8f9fa] border-t border-gray-100 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-12 gap-12 mb-16">
            <div className="col-span-5">
              <h2 
                className="text-[26px] font-black text-[#121621] mb-6 tracking-tight cursor-pointer" 
                onClick={() => navigate('/')}
              >
                T-Goda
              </h2>
              <p className="text-[14px] text-[#737373] leading-[1.7] max-w-sm mb-10 font-normal">
                Making world travel accessible, affordable, and delightful for everyone since 2024. Your journey starts here.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
