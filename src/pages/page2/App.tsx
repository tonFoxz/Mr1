/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Calendar, 
  User, 
  MapPin, 
  Star, 
  Wifi, 
  Waves, 
  Utensils, 
  Bus, 
  Dumbbell, 
  Check, 
  ChevronLeft, 
  ChevronRight,
  BadgeCheck,
  Facebook,
  Instagram,
  Twitter,
  Flame,
  LayoutGrid,
  ListFilter,
  Heart,
  Menu,
  X
} from 'lucide-react';
import { HOTELS } from './constants';
import { Hotel } from './types';

// --- Sub-components ---

const Logo = () => {
  const navigate = useNavigate();
  return (
    <div className="flex items-center gap-1 cursor-pointer" onClick={() => navigate('/')}>
      <span className="text-primary font-bold text-2xl tracking-tighter">T-Goda</span>
    </div>
  );
};

const Navbar = () => {
  const [activeTab, setActiveTab] = useState('Hotels');
  const tabs = ['Hotels', 'Flights', 'Bundles', 'Activities'];

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo />
          <div className="hidden md:flex items-center gap-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-1 py-1 text-sm font-medium transition-colors ${
                  activeTab === tab ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary mt-1"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-gray-700 hover:text-primary">Sign In</button>
          <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all custom-shadow">
            Create Account
          </button>
        </div>
      </div>
    </nav>
  );
};

const SearchSection = () => {
  return (
    <div className="bg-white border-b border-gray-200 py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-2">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-2">
          <div className="relative group col-span-1 md:col-span-2">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="text-primary w-5 h-5" />
            </div>
            <div className="flex flex-col border border-gray-200 rounded-lg p-2 bg-gray-50 group-hover:bg-white transition-colors">
              <span className="text-[10px] uppercase font-bold text-gray-500 ml-8">Destination</span>
              <input 
                type="text" 
                defaultValue="Bali, Indonesia"
                className="bg-transparent border-none focus:ring-0 text-sm font-bold ml-8 p-0 w-full"
              />
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Calendar className="text-primary w-5 h-5" />
            </div>
            <div className="flex flex-col border border-gray-200 rounded-lg p-2 bg-gray-50 group-hover:bg-white transition-colors">
              <span className="text-[10px] uppercase font-bold text-gray-500 ml-8">Dates</span>
              <span className="text-sm font-bold ml-8">Oct 12 - Oct 19, 2024</span>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <User className="text-primary w-5 h-5" />
            </div>
            <div className="flex flex-col border border-gray-200 rounded-lg p-2 bg-gray-50 group-hover:bg-white transition-colors">
              <span className="text-[10px] uppercase font-bold text-gray-500 ml-8">Travelers</span>
              <span className="text-sm font-bold ml-8">2 Adults, 1 Room</span>
            </div>
          </div>
        </div>

        <button className="bg-secondary text-white rounded-lg font-bold hover:bg-secondary/90 transition-all text-sm py-4 px-8 shadow-md whitespace-nowrap self-stretch">
          Update Search
        </button>
      </div>
    </div>
  );
};

const FilterSection = () => {
  const sections = [
    { title: "Price Range", type: "range", content: "$0 - $1000+" },
    { title: "Property Type", items: ["Hotels", "Resorts", "Apartments", "Villas"] },
    { title: "Star Rating", items: [5, 4.5] },
    { title: "Facilities", items: ["Free Wi-Fi", "Swimming Pool", "Fitness Center", "Spa", "Parking", "Pet Friendly"] },
    { title: "Review Score", items: ["Superb 9+", "Very Good 8+", "Good 7+"] },
    { title: "Neighborhood", items: ["Patong", "Karon", "Kata", "Kamala"] },
    { title: "Bed Type", items: ["Single", "Double", "King"] },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <ListFilter className="w-7 h-7 text-[#0057b8]" />
        <h3 className="text-[28px] font-medium text-[#333333]">Filters</h3>
      </div>

      {sections.map((section, idx) => (
        <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
          <h4 className="font-bold text-xs mb-3 text-gray-700">{section.title}</h4>
          {section.type === 'range' ? (
            <div className="space-y-4">
              <div className="flex justify-between text-[14px] font-medium text-[#4a5568]">
                <span>$0</span>
                <span>$1000+</span>
              </div>
              <div className="relative">
                <input 
                  type="range" 
                  className="w-full h-1.5 bg-[#e2e8f0] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:border-none" 
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {section.items?.map((item, i) => (
                <label key={i} className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input type="checkbox" className="peer appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-primary checked:border-primary transition-all" />
                    <Check className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity left-0.5" />
                  </div>
                  <span className="text-xs text-gray-600 group-hover:text-primary transition-colors flex items-center gap-1">
                    {typeof item === 'number' ? (
                      <div className="flex text-accent">
                        {[...Array(Math.floor(item))].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                        {item % 1 !== 0 && (
                          <Star className="w-3 h-3" />
                        )}
                      </div>
                    ) : item}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}

      <div className="relative rounded-xl overflow-hidden group cursor-pointer shadow-md">
        <img 
          src="https://images.unsplash.com/photo-1518509562904-eec7656403cc?auto=format&fit=crop&q=80&w=400" 
          alt="Map" 
          className="w-full h-24 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <button className="bg-white px-3 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-lg hover:bg-primary hover:text-white transition-all">
            <MapPin className="w-3 h-3" />
            View on Map
          </button>
        </div>
      </div>
    </div>
  );
};

const FlashDeals = ({ onClaim }: { onClaim: (hotel: Hotel) => void }) => {
  const [timeLeft, setTimeLeft] = useState({ h: 8, m: 45, s: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashHotels = HOTELS.filter(h => h.isFlashDeal);

  return (
    <div className="border-[1.5px] border-secondary rounded-[4px] overflow-hidden shadow-md mb-6 bg-white cursor-pointer" onClick={() => onClaim(flashHotels[0])}>
      <div className="bg-[#fff1f1] px-4 py-2.5 flex items-center justify-between border-b border-secondary/20">
        <div className="flex items-center gap-2 text-[#b11226]">
          <Flame className="w-6 h-6 fill-current" />
          <span className="font-semibold text-[18px]">Flash Deals for You</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Ends in:</span>
          <div className="bg-flash text-white px-3 py-1.5 rounded-[4px] text-xs font-bold flex items-center gap-2 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-6 text-center">{timeLeft.h.toString().padStart(2, '0')}</span>
              <span className="opacity-60 text-xs">:</span>
              <span className="w-6 text-center">{timeLeft.m.toString().padStart(2, '0')}</span>
              <span className="opacity-60 text-xs">:</span>
              <span className="w-6 text-center">{timeLeft.s.toString().padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-0 border-t border-gray-100">
        {flashHotels.map((hotel, idx) => (
          <div key={hotel.id} className={`flex border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors`}>
            <div className="w-1/3 relative overflow-hidden h-40">
              <img src={hotel.image} className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2 bg-flash text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
                {hotel.flashDiscount}
              </div>
            </div>
            <div className="p-4 flex-1 flex justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <h3 className="font-bold text-[16px] text-gray-800 leading-tight">{hotel.name}</h3>
                  <div className="flex items-center gap-0.5">
                    {[...Array(hotel.rating)].map((_, i) => <Star key={i} className="w-[11px] h-[11px] fill-[#ffb700] text-[#ffb700]" />)}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#595959] font-normal leading-none">
                  <MapPin className="w-3 h-3 text-[#006ce4]" />
                  <span>{hotel.location}</span>
                </div>
              </div>
              <div className="text-right flex flex-col justify-between items-end">
                <div className="flex flex-col items-end">
                   <span className="text-xs text-gray-400 line-through">${hotel.originalPrice.toLocaleString()}</span>
                   <div className="flex items-baseline gap-1">
                     <span className="text-2xl font-black text-flash">${hotel.discountedPrice}</span>
                     <span className="text-[10px] text-gray-400">/night</span>
                   </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onClaim(hotel); }}
                  className="bg-flash text-white px-5 py-1.5 rounded-lg text-xs font-bold hover:scale-105 transition-transform shadow-md"
                >
                  Claim
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

function HotelCard({ hotel, onBook }: { hotel: Hotel, onBook: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={onBook}
      className="bg-white rounded-[4px] overflow-hidden shadow-sm flex mb-4 hover:shadow-md transition-shadow group border border-gray-200 cursor-pointer"
    >
      <div className="w-[320px] h-[240px] relative overflow-hidden shrink-0">
        <img 
          src={hotel.image} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
        {hotel.label && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-[#006ce4] text-[13px] font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-md border border-[#e7f0ff]">
            <BadgeCheck className="w-5 h-5 fill-[#006ce4] text-white" />
            {hotel.label}
          </div>
        )}
      </div>
      
      <div className="flex-1 p-8 flex justify-between gap-12">
        <div className="flex flex-col h-full flex-1">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-[28px] text-[#333333] leading-tight tracking-tight">{hotel.name}</h3>
              <div className="flex items-center gap-0.5 mt-2 shrink-0">
                {[...Array(hotel.rating)].map((_, i) => <Star key={i} className="w-[14px] h-[14px] fill-[#ffb700] text-[#ffb700]" />)}
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[16px] text-[#595959] mb-8 font-normal leading-none whitespace-nowrap">
               <MapPin className="w-5 h-5 text-[#595959]" />
               <span>{hotel.location} • 0.8 km from beach</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 mb-8">
             {hotel.amenities.map((item, i) => (
                <span key={i} className="bg-[#ebf0f7] text-[#333333] px-3.5 py-2 rounded-[6px] text-[14px] font-medium flex items-center gap-2.5">
                  {item === 'Free Wi-Fi' && <Wifi className="w-5 h-5 text-[#333333]" />}
                  {item === 'Pool' && <Waves className="w-5 h-5 text-[#333333]" />}
                  {item === 'Breakfast' && <Utensils className="w-5 h-5 text-[#333333]" />}
                  {item === 'Airport Shuttle' && <Bus className="w-5 h-5 text-[#333333]" />}
                  {item === 'Gym' && <Dumbbell className="w-5 h-5 text-[#333333]" />}
                  {item}
                </span>
             ))}
          </div>

          <div className="mt-auto">
            <p className="text-[16px] text-[#595959] font-normal leading-relaxed">{hotel.description || 'Free cancellation before Oct 10'}</p>
          </div>
        </div>

        <div className="flex flex-col items-end justify-between min-w-[200px]">
          {hotel.reviewScore && (
            <div className="bg-[#ebf3ff] px-4 py-3 rounded-[12px] flex flex-col items-end w-fit">
              <div className="flex items-center gap-2">
                <span className="text-[#006ce4] font-bold text-[18px] leading-none">{hotel.reviewScore}</span>
                <span className="text-[#006ce4] font-bold text-[18px] leading-none">{hotel.reviewLabel}</span>
              </div>
              <p className="text-[#595959] text-[13px] font-normal leading-none mt-1.5">{hotel.reviewCount?.toLocaleString()} reviews</p>
            </div>
          )}

          <div className="text-right mt-auto w-full flex flex-col items-end">
              {hotel.originalPrice && hotel.originalPrice > hotel.discountedPrice && (
                <div className="relative inline-block">
                  <p className="text-[18px] text-[#595959] mb-[-4px] font-medium opacity-80">${hotel.originalPrice.toLocaleString()}</p>
                  <div className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-[#595959] opacity-80 rotate-[-12deg]"></div>
                </div>
              )}
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-[42px] font-bold text-[#b11226] leading-none">${hotel.discountedPrice.toLocaleString()}</span>
                <span className="text-[18px] text-[#595959] font-medium">/night</span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onBook(); }}
                className="bg-[#b11226] text-white px-10 py-5 rounded-[12px] font-bold text-[22px] hover:bg-[#9a0f21] transition-all w-full shadow-sm active:scale-[0.98]"
              >
                Book Now
              </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const HotelDetails = ({ hotel, onBack }: { hotel: Hotel, onBack: () => void }) => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-8 font-semibold"
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative rounded-3xl overflow-hidden h-[500px] shadow-2xl">
            <img src={hotel.image} className="w-full h-full object-cover" alt={hotel.name} />
          </div>
          
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">{hotel.name}</h1>
              <div className="flex items-center gap-0.5 mt-2">
                {[...Array(hotel.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-accent text-accent" />)}
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-gray-500 mb-8 text-lg">
              <MapPin className="w-5 h-5" />
              <span>{hotel.location}</span>
            </div>

            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="leading-relaxed">
                Experience unparalleled luxury and breathtaking views at {hotel.name}. 
                Nestled in the heart of {hotel.location.split(',')[0]}, this exceptional property 
                offers a perfect blend of modern comfort and traditional charm.
              </p>
              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">Highlights</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hotel.amenities.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <div className="flex justify-between items-baseline mb-8">
                <span className="text-gray-500 font-medium">Starting from</span>
                <div className="text-right">
                  {hotel.originalPrice && (
                     <p className="text-gray-400 line-through text-lg mb-1">${hotel.originalPrice}</p>
                  )}
                  <p className="text-5xl font-black text-primary leading-none">${hotel.discountedPrice}</p>
                  <p className="text-gray-500 text-sm mt-2">per night, taxes included</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex flex-col gap-1 boder border-gray-100 rounded-xl p-4 bg-gray-50">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Dates</span>
                  <span className="text-sm font-bold text-gray-800">Oct 12 - Oct 19, 2024</span>
                </div>
                <div className="flex flex-col gap-1 boder border-gray-100 rounded-xl p-4 bg-gray-50">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Guests</span>
                  <span className="text-sm font-bold text-gray-800">2 Adults, 1 Room</span>
                </div>
              </div>

              <button className="w-full bg-secondary text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-secondary/90 transition-all active:scale-[0.98]">
                Reserve Now
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-green-600 font-medium text-sm">
                <Flame className="w-4 h-4 fill-current" />
                Special offer: 15% discount applied
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">Reviews</h3>
                <div className="bg-primary text-white font-bold p-2 px-3 rounded-xl text-xl">
                  {hotel.reviewScore}
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-4">Based on {hotel.reviewCount?.toLocaleString()} verified guest reviews</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[92%]"></div>
                  </div>
                  <span className="text-xs font-bold text-gray-700 w-12 text-right">92%</span>
                </div>
                <p className="text-xs text-gray-400 text-center">Recommended by most travelers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};;

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1 flex flex-col">
             <h2 className="text-[24px] font-bold text-[#333333] mb-6">T-Goda</h2>
             <p className="text-[#595959] text-[16px] leading-[1.6] mb-8 max-w-[320px]">
               Making world travel accessible, affordable, and delightful for everyone since 2024. Your journey starts here.
             </p>
             <p className="text-[#595959] text-[16px] mb-10">
               © 2024 T-Goda Booking. All rights reserved.
             </p>
             <div className="flex gap-4 items-center">
                <div className="w-9 h-9 rounded-full bg-[#f0f2f5] flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                  <Facebook className="w-5 h-5 text-white fill-current" />
                </div>
                <div className="w-9 h-9 rounded-full bg-[#f0f2f5] flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                  <Instagram className="w-5 h-5 text-gray-400" />
                </div>
                <div className="w-9 h-9 rounded-full bg-[#f0f2f5] flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                  <Twitter className="w-5 h-5 text-gray-400 fill-current" />
                </div>
             </div>
          </div>
          
          <div className="pt-2">
            <h4 className="font-bold text-[18px] text-[#333333] mb-8">Company</h4>
            <ul className="space-y-5">
              <li><a href="#" className="text-[#595959] text-[16px] hover:text-[#006ce4] transition-colors leading-none block">About Us</a></li>
              <li><a href="#" className="text-[#595959] text-[16px] hover:text-[#006ce4] transition-colors leading-none block">Careers</a></li>
            </ul>
          </div>

          <div className="pt-2">
             <h4 className="font-bold text-[18px] text-[#333333] mb-8">Support</h4>
             <ul className="space-y-5">
              <li><a href="#" className="text-[#595959] text-[16px] hover:text-[#006ce4] transition-colors leading-none block">Support</a></li>
              <li><a href="#" className="text-[#595959] text-[16px] hover:text-[#006ce4] transition-colors leading-none block">Mobile App</a></li>
            </ul>
          </div>

          <div className="pt-2">
             <h4 className="font-bold text-[18px] text-[#333333] mb-8">Legal</h4>
             <ul className="space-y-5">
              <li><a href="#" className="text-[#595959] text-[16px] hover:text-[#006ce4] transition-colors leading-none block">Privacy Policy</a></li>
              <li><a href="#" className="text-[#595959] text-[16px] hover:text-[#006ce4] transition-colors leading-none block">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'list' | 'details'>('list');
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  const regularHotels = HOTELS.filter(h => !h.isFlashDeal);

  const handleBookNow = (hotel: Hotel) => {
    navigate('/page3');
  };

  const handleBackToList = () => {
    setView('list');
    setSelectedHotel(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <AnimatePresence mode="wait">
        {view === 'list' ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SearchSection />
            <main className="max-w-7xl mx-auto flex-1 w-full flex gap-8 py-8 px-4">
              {/* Sidebar */}
              <aside className="w-64 hidden lg:block shrink-0">
                <FilterSection />
              </aside>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">245 properties in Bali</h2>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-gray-500">Sort by:</span>
                    <button className="flex items-center gap-1 font-bold text-secondary text-sm">
                      Recommended
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </button>
                  </div>
                </div>

                <FlashDeals onClaim={handleBookNow} />

                <div className="space-y-4">
                  {regularHotels.map(hotel => (
                    <HotelCard key={hotel.id} hotel={hotel} onBook={() => handleBookNow(hotel)} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 mt-12 mb-8">
                   <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-500"><ChevronLeft className="w-4 h-4" /></button>
                   <button className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-lg font-bold shadow-md">1</button>
                   <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-600">2</button>
                   <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-600">3</button>
                   <span className="text-gray-400">...</span>
                   <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-600">12</button>
                   <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-500"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
            </main>
          </motion.div>
        ) : (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {selectedHotel && (
              <HotelDetails hotel={selectedHotel} onBack={handleBackToList} />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      {/* Floating mobile floating button or helper */}
      <div className="lg:hidden fixed bottom-6 right-6 z-40">
        <button className="bg-primary text-white p-4 rounded-full shadow-2xl flex items-center gap-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
