/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { useNavigate, Routes, Route } from 'react-router-dom';
import Page2 from './pages/page2/App.tsx';
import Page3 from './pages/page3/App.tsx';
import {  
  Search, 
  ShieldCheck, 
  Headphones, 
  CalendarCheck, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter,
  CheckCircle2,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const destinations = [
  {
    id: 1,
    name: "Bangkok, Thailand",
    price: 120,
    image: "/images/p1.png",
    badge: "TOP RATED"
  },
  {
    id: 2,
    name: "Tokyo, Japan",
    price: 250,
    image: "/images/p2.png"
  },
  {
    id: 3,
    name: "Paris, France",
    price: 180,
    image: "/images/p3.png"
  },
  {
    id: 4,
    name: "London, UK",
    price: 210,
    image: "/images/p4.png"
  }
];

export default function App() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<{ id: number; message: string }[]>([]);

  const addNotification = useCallback((message: string) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  }, []);

  const removeNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <Routes>
      <Route path="/" element={
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A] overflow-x-hidden">
      {/* Notifications Portal */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto bg-white border border-gray-100 shadow-2xl rounded-2xl p-4 flex items-center gap-4 min-w-[320px] max-w-sm"
            >
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm text-gray-900">Success!</h4>
                <p className="text-xs text-gray-500 font-medium">{n.message}</p>
              </div>
              <button 
                onClick={() => removeNotification(n.id)}
                className="p-1 hover:bg-gray-50 rounded-lg transition-colors group"
              >
                <X className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
              </button>
              <motion.div 
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 4, ease: "linear" }}
                className="absolute bottom-0 left-0 h-1 bg-green-500 rounded-b-2xl opacity-20"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full bg-white border-b border-gray-100 sticky top-0 z-50"
      >
        <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-10">
            <div className="text-2xl font-bold text-[#006CE4] tracking-tight">
              T-Goda
            </div>
            <div className="hidden gap-8 md:flex">
              <a href="#" className="text-sm font-medium border-b-2 border-[#006CE4] pb-2 -mb-[18px] text-[#006CE4]">Hotels</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#006CE4] pb-2">Flights</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#006CE4] pb-2">Bundles</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#006CE4] pb-2">Activities</a>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => addNotification("Welcome back! Redirecting to sign in...")}
              className="text-sm font-medium text-gray-700 hover:text-[#006CE4]"
            >
              Sign In
            </button>
            <button 
              onClick={() => addNotification("Account created successfully! Welcome to T-Goda.")}
              className="bg-[#006CE4] text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-[#005cbd] transition-colors"
            >
              Create Account
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="px-6 pt-8 pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-[500px] max-w-7xl mx-auto rounded-[32px] overflow-hidden group shadow-2xl"
        >
          <img 
            src="/images/p6.png" 
            alt="Paradise Beach" 
            className="absolute inset-0 object-cover w-full h-full brightness-75 group-hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center bg-black/30">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight drop-shadow-lg">
              Escape to Your Perfect<br />Paradise
            </h1>
            <p className="text-lg text-white/90 mb-10 max-w-2xl font-medium drop-shadow-md">
              Unlock exclusive prices on over 2 million properties and flights across the globe.
            </p>

            {/* Search Bar */}
            <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md p-1.5 rounded-2xl flex flex-col md:flex-row items-center gap-2 border border-white/20">
              <div className="flex-1 w-full bg-white rounded-xl flex items-center px-4 py-3 gap-3">
                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                  <path d="M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C12.4333 0 14.5625 0.7625 16.3875 2.2875C18.2125 3.8125 19.35 5.725 19.8 8.025H17.75C17.4333 6.80833 16.8625 5.72083 16.0375 4.7625C15.2125 3.80417 14.2 3.08333 13 2.6V3C13 3.55 12.8042 4.02083 12.4125 4.4125C12.0208 4.80417 11.55 5 11 5H9V7C9 7.28333 8.90417 7.52083 8.7125 7.7125C8.52083 7.90417 8.28333 8 8 8H6V10H8V13H7L2.2 8.2C2.15 8.5 2.10417 8.8 2.0625 9.1C2.02083 9.4 2 9.7 2 10C2 12.1833 2.76667 14.0583 4.3 15.625C5.83333 17.1917 7.73333 17.9833 10 18V20ZM19.1 19.5L15.9 16.3C15.55 16.5 15.175 16.6667 14.775 16.8C14.375 16.9333 13.95 17 13.5 17C12.25 17 11.1875 16.5625 10.3125 15.6875C9.4375 14.8125 9 13.75 9 12.5C9 11.25 9.4375 10.1875 10.3125 9.3125C11.1875 8.4375 12.25 8 13.5 8C14.75 8 15.8125 8.4375 16.6875 9.3125C17.5625 10.1875 18 11.25 18 12.5C18 12.95 17.9333 13.375 17.8 13.775C17.6667 14.175 17.5 14.55 17.3 14.9L20.5 18.1L19.1 19.5ZM13.5 15C14.2 15 14.7917 14.7583 15.275 14.275C15.7583 13.7917 16 13.2 16 12.5C16 11.8 15.7583 11.2083 15.275 10.725C14.7917 10.2417 14.2 10 13.5 10C12.8 10 12.2083 10.2417 11.725 10.725C11.2417 11.2083 11 11.8 11 12.5C11 13.2 11.2417 13.7917 11.725 14.275C12.2083 14.7583 12.8 15 13.5 15Z" fill="#727784"/>
                </svg>
                <input 
                  type="text" 
                  placeholder="Where to next?" 
                  className="w-full outline-none text-sm font-medium"
                />
              </div>
              <div className="flex-1 w-full bg-white rounded-xl flex items-center px-4 py-3 gap-3">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                  <path d="M2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V4C0 3.45 0.195833 2.97917 0.5875 2.5875C0.979167 2.19583 1.45 2 2 2H3V0H5V2H13V0H15V2H16C16.55 2 17.0208 2.19583 17.4125 2.5875C17.8042 2.97917 18 3.45 18 4V18C18 18.55 17.8042 19.0208 17.4125 19.4125C17.0208 19.8042 16.55 20 16 20H2ZM2 18H16V8H2V18ZM2 6H16V4H2V6ZM2 6V4V6ZM9 12C8.71667 12 8.47917 11.9042 8.2875 11.7125C8.09583 11.5208 8 11.2833 8 11C8 10.7167 8.09583 10.4792 8.2875 10.2875C8.47917 10.0958 8.71667 10 9 10C9.28333 10 9.52083 10.0958 9.7125 10.2875C9.90417 10.4792 10 10.7167 10 11C10 11.2833 9.90417 11.5208 9.7125 11.7125C9.52083 11.9042 9.28333 12 9 12ZM5 12C4.71667 12 4.47917 11.9042 4.2875 11.7125C4.09583 11.5208 4 11.2833 4 11C4 10.7167 4.09583 10.4792 4.2875 10.2875C4.47917 10.0958 4.71667 10 5 10C5.28333 10 5.52083 10.0958 5.7125 10.2875C5.90417 10.4792 6 10.7167 6 11C6 11.2833 5.90417 11.5208 5.7125 11.7125C5.52083 11.9042 5.28333 12 5 12ZM13 12C12.7167 12 12.4792 11.9042 12.2875 11.7125C12.0958 11.5208 12 11.2833 12 11C12 10.7167 12.0958 10.4792 12.2875 10.2875C12.4792 10.0958 12.7167 10 13 10C13.2833 10 13.5208 10.0958 13.7125 10.2875C13.9042 10.4792 14 10.7167 14 11C14 11.2833 13.9042 11.5208 13.7125 11.7125C13.5208 11.9042 13.2833 12 13 12ZM9 16C8.71667 16 8.47917 15.9042 8.2875 15.7125C8.09583 15.5208 8 15.2833 8 15C8 14.7167 8.09583 14.4792 8.2875 14.2875C8.47917 14.0958 8.71667 14 9 14C9.28333 14 9.52083 14.0958 9.7125 14.2875C9.90417 14.4792 10 14.7167 10 15C10 15.2833 9.90417 15.5208 9.7125 15.7125C9.52083 15.9042 9.28333 16 9 16ZM5 16C4.71667 16 4.47917 15.9042 4.2875 15.7125C4.09583 15.5208 4 15.2833 4 15C4 14.7167 4.09583 14.4792 4.2875 14.2875C4.47917 14.0958 4.71667 14 5 14C5.28333 14 5.52083 14.0958 5.7125 14.2875C5.90417 14.4792 6 14.7167 6 15C6 15.2833 5.90417 15.5208 5.7125 15.7125C5.52083 15.9042 5.28333 16 5 16ZM13 16C12.7167 16 12.4792 15.9042 12.2875 15.7125C12.0958 15.5208 12 15.2833 12 15C12 14.7167 12.0958 14.4792 12.2875 14.2875C12.4792 14.0958 12.7167 14 13 14C13.2833 14 13.5208 14.0958 13.7125 14.2875C13.9042 14.4792 14 14.7167 14 15C14 15.2833 13.9042 15.5208 13.7125 15.7125C13.5208 15.9042 13.2833 16 13 16Z" fill="#727784"/>
                </svg>
                <input 
                  type="text" 
                  placeholder="Oct 12 - Oct 18" 
                  className="w-full outline-none text-sm font-medium"
                />
              </div>
              <button 
                onClick={() => {
                  addNotification("Searching for the best paradise deals...");
                  navigate('/page2');
                }}
                className="w-full md:w-auto bg-[#006CE4] text-white px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg active:scale-95"
              >
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-6 pb-20 bg-white">
        <div className="grid grid-cols-1 gap-6 mx-auto md:grid-cols-3 max-w-7xl">
          {[
            {
              icon: () => (
                <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24.25 15.3125L15.3125 24.25C15.0625 24.5 14.7812 24.6875 14.4688 24.8125C14.1562 24.9375 13.8438 25 13.5312 25C13.2188 25 12.9062 24.9375 12.5938 24.8125C12.2812 24.6875 12 24.5 11.75 24.25L0.71875 13.2188C0.489583 12.9896 0.3125 12.724 0.1875 12.4219C0.0625 12.1198 0 11.8021 0 11.4688V2.5C0 1.8125 0.244792 1.22396 0.734375 0.734375C1.22396 0.244792 1.8125 0 2.5 0H11.4688C11.8021 0 12.125 0.0677083 12.4375 0.203125C12.75 0.338542 13.0208 0.520833 13.25 0.75L24.25 11.7812C24.5 12.0312 24.6823 12.3125 24.7969 12.625C24.9115 12.9375 24.9688 13.25 24.9688 13.5625C24.9688 13.875 24.9115 14.1823 24.7969 14.4844C24.6823 14.7865 24.5 15.0625 24.25 15.3125ZM13.5312 22.5L22.4688 13.5625L11.4375 2.5H2.5V11.4375L13.5312 22.5ZM5.625 7.5C6.14583 7.5 6.58854 7.31771 6.95312 6.95312C7.31771 6.58854 7.5 6.14583 7.5 5.625C7.5 5.10417 7.31771 4.66146 6.95312 4.29688C6.58854 3.93229 6.14583 3.75 5.625 3.75C5.10417 3.75 4.66146 3.93229 4.29688 4.29688C3.93229 4.66146 3.75 5.10417 3.75 5.625C3.75 6.14583 3.93229 6.58854 4.29688 6.95312C4.66146 7.31771 5.10417 7.5 5.625 7.5Z" fill="#005CBD"/>
                </svg>
              ),
              title: "Best Price Guarantee",
              desc: "Find a lower price? We'll match it and give you a voucher for your next trip.",
              color: "bg-blue-50",
              iconColor: "text-blue-500"
            },
            {
              icon: () => (
                <svg width="25" height="23" viewBox="0 0 25 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.25 22.5V20H21.25V11.125C21.25 8.6875 20.401 6.61979 18.7031 4.92188C17.0052 3.22396 14.9375 2.375 12.5 2.375C10.0625 2.375 7.99479 3.22396 6.29688 4.92188C4.59896 6.61979 3.75 8.6875 3.75 11.125V18.75H2.5C1.8125 18.75 1.22396 18.5052 0.734375 18.0156C0.244792 17.526 0 16.9375 0 16.25V13.75C0 13.3125 0.109375 12.901 0.328125 12.5156C0.546875 12.1302 0.854167 11.8229 1.25 11.5938L1.34375 9.9375C1.51042 8.52083 1.92188 7.20833 2.57812 6C3.23438 4.79167 4.05729 3.73958 5.04688 2.84375C6.03646 1.94792 7.17188 1.25 8.45312 0.75C9.73438 0.25 11.0833 0 12.5 0C13.9167 0 15.2604 0.25 16.5312 0.75C17.8021 1.25 18.9375 1.94271 19.9375 2.82812C20.9375 3.71354 21.7604 4.76042 22.4062 5.96875C23.0521 7.17708 23.4688 8.48958 23.6562 9.90625L23.75 11.5312C24.1458 11.7188 24.4531 12 24.6719 12.375C24.8906 12.75 25 13.1458 25 13.5625V16.4375C25 16.8542 24.8906 17.25 24.6719 17.625C24.4531 18 24.1458 18.2812 23.75 18.4688V20C23.75 20.6875 23.5052 21.276 23.0156 21.7656C22.526 22.2552 21.9375 22.5 21.25 22.5H11.25ZM8.75 13.75C8.39583 13.75 8.09896 13.6302 7.85938 13.3906C7.61979 13.151 7.5 12.8542 7.5 12.5C7.5 12.1458 7.61979 11.849 7.85938 11.6094C8.09896 11.3698 8.39583 11.25 8.75 11.25C9.10417 11.25 9.40104 11.3698 9.64062 11.6094C9.88021 11.849 10 12.1458 10 12.5C10 12.8542 9.88021 13.151 9.64062 13.3906C9.40104 13.6302 9.10417 13.75 8.75 13.75ZM16.25 13.75C15.8958 13.75 15.599 13.6302 15.3594 13.3906C15.1198 13.151 15 12.8542 15 12.5C15 12.1458 15.1198 11.849 15.3594 11.6094C15.599 11.3698 15.8958 11.25 16.25 11.25C16.6042 11.25 16.901 11.3698 17.1406 11.6094C17.3802 11.849 17.5 12.1458 17.5 12.5C17.5 12.8542 17.3802 13.151 17.1406 13.3906C16.901 13.6302 16.6042 13.75 16.25 13.75ZM5.03125 11.8125C4.88542 9.60417 5.55208 7.70833 7.03125 6.125C8.51042 4.54167 10.3542 3.75 12.5625 3.75C14.4167 3.75 16.0469 4.33854 17.4531 5.51562C18.8594 6.69271 19.7083 8.19792 20 10.0312C18.1042 10.0104 16.3594 9.5 14.7656 8.5C13.1719 7.5 11.9479 6.14583 11.0938 4.4375C10.7604 6.10417 10.0573 7.58854 8.98438 8.89062C7.91146 10.1927 6.59375 11.1667 5.03125 11.8125Z" fill="#B61B4A"/>
                </svg>
              ),
              title: "24/7 Global Support",
              desc: "Our world-class support team is here to help you anywhere, anytime in 40+ languages.",
              color: "bg-red-50",
              iconColor: "text-red-500"
            },
            {
              icon: () => (
                <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.5 25V21.25H13.75V18.75H17.5V15H20V18.75H23.75V21.25H20V25H17.5ZM2.5 22.5C1.8125 22.5 1.22396 22.2552 0.734375 21.7656C0.244792 21.276 0 20.6875 0 20V5C0 4.3125 0.244792 3.72396 0.734375 3.23438C1.22396 2.74479 1.8125 2.5 2.5 2.5H3.75V0H6.25V2.5H13.75V0H16.25V2.5H17.5C18.1875 2.5 18.776 2.74479 19.2656 3.23438C19.7552 3.72396 20 4.3125 20 5V12.625C19.5833 12.5625 19.1667 12.5312 18.75 12.5312C18.3333 12.5312 17.9167 12.5625 17.5 12.625V10H2.5V20H11.25C11.25 20.4167 11.2812 20.8333 11.3438 21.25C11.4062 21.6667 11.5208 22.0833 11.6875 22.5H2.5ZM2.5 7.5H17.5V5H2.5V7.5ZM2.5 7.5V5V7.5Z" fill="#8A5100"/>
                </svg>
              ),
              title: "Flexible Booking",
              desc: "Life happens. Most of our properties offer free cancellation for peace of mind.",
              color: "bg-orange-50",
              iconColor: "text-orange-500"
            }

          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-gray-50 text-center border border-gray-100 hover:shadow-xl hover:bg-white transition-all duration-300"
            >
              <div className={`w-12 h-12 ${feature.color} ${feature.iconColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Destinations */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Trending Destinations</h2>
              <p className="text-gray-500">Handpicked favorites for your next adventure</p>
            </div>
            <a href="#" className="text-[#006CE4] font-bold text-sm hover:underline">View all</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, idx) => (
              <motion.div 
                key={dest.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 260,
                  damping: 20
                }}
                className="group cursor-pointer"
                onClick={() => navigate('/page2')}
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-lg">
                  <img 
                    src={dest.image} 
                    alt={dest.name} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {dest.badge && (
                    <div className="absolute bottom-4 left-4 bg-white text-[#1A1A1A] text-[11px] font-bold px-3.5 py-2 rounded-full shadow-md tracking-wider uppercase leading-none">
                      {dest.badge}
                    </div>
                  )}
                </div>
                <h4 className="font-bold text-lg mb-0.5">{dest.name}</h4>
                <div className="text-gray-500 text-sm">
                  Starting from <span className="text-[#006CE4] font-bold">${dest.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Summer Sales Section */}
      <section className="px-6 pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-[#B61B4A] rounded-[32px] overflow-hidden flex flex-col md:flex-row relative min-h-[400px]"
        >
          {/* Large Background Tag Icon */}
          <motion.div 
            animate={{ 
              y: [0, -15, 0],
              rotate: [-12, -10, -12]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute top-1/2 left-[50%] -translate-y-1/2 w-[380px] h-[380px] opacity-[0.12] pointer-events-none text-black select-none z-0"
          >
            <svg width="100%" height="100%" viewBox="0 0 250 250" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M242.5 153.125L153.125 242.5C150.625 245 147.812 246.875 144.688 248.125C141.562 249.375 138.438 250 135.312 250C132.188 250 129.062 249.375 125.938 248.125C122.812 246.875 120 245 117.5 242.5L7.1875 132.188C4.89583 129.896 3.125 127.24 1.875 124.219C0.625 121.198 0 118.021 0 114.688V25C0 18.125 2.44792 12.2396 7.34375 7.34375C12.2396 2.44792 18.125 0 25 0H114.688C118.021 0 121.25 0.677083 124.375 2.03125C127.5 3.38542 130.208 5.20833 132.5 7.5L242.5 117.812C245 120.312 246.823 123.125 247.969 126.25C249.115 129.375 249.688 132.5 249.688 135.625C249.688 138.75 249.115 141.823 247.969 144.844C246.823 147.865 245 150.625 242.5 153.125ZM56.25 75C61.4583 75 65.8854 73.1771 69.5312 69.5312C73.1771 65.8854 75 61.4583 75 56.25C75 51.0417 73.1771 46.6146 69.5312 42.9688C65.8854 39.3229 61.4583 37.5 56.25 37.5C51.0417 37.5 46.6146 39.3229 42.9688 42.9688C39.3229 46.6146 37.5 51.0417 37.5 56.25C37.5 61.4583 39.3229 65.8854 42.9688 69.5312C46.6146 73.1771 51.0417 75 56.25 75ZM137.5 193.75L181.25 150C183.542 147.708 185.365 145 186.719 141.875C188.073 138.75 188.75 135.417 188.75 131.875C188.75 124.792 186.25 118.75 181.25 113.75C176.25 108.75 170.208 106.25 163.125 106.25C159.167 106.25 155.26 107.396 151.406 109.688C147.552 111.979 142.917 115.833 137.5 121.25C131.25 115.417 126.354 111.458 122.812 109.375C119.271 107.292 115.625 106.25 111.875 106.25C104.792 106.25 98.75 108.75 93.75 113.75C88.75 118.75 86.25 124.792 86.25 131.875C86.25 135.417 86.9271 138.75 88.2812 141.875C89.6354 145 91.4583 147.708 93.75 150L137.5 193.75Z" fill="currentColor" />
            </svg>
          </motion.div>

          <div className="flex-1 p-12 md:p-16 flex flex-col justify-center text-white relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">
              Summer Sales: Up to <br />40% Off!
            </h2>
            <p className="text-lg text-white/80 mb-10 max-w-md font-medium leading-relaxed">
              Exclusive member deals on flights and luxury hotels for your next summer getaway. Valid until Oct 31st.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addNotification("Loading summer sales collection...")}
                className="bg-white text-[#C81E3C] px-8 py-3.5 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-xl shadow-black/10"
              >
                Explore Deals
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addNotification("Thank you for joining Club T-Goda! Check your email.")}
                className="border-2 border-white text-white px-8 py-3.5 rounded-xl font-bold hover:bg-white/10 transition-colors"
              >
                Join Club T-Goda
              </motion.button>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            viewport={{ once: true }}
            className="w-full md:w-[420px] p-8 md:p-12 relative transition-all duration-500"
          >
            <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-2xl mx-auto bg-white/5">
              <img 
                src="/images/p5.png" 
                alt="Luxury Pool" 
                className="w-full h-full object-cover" 
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Newsletter Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 pb-12"
      >
        <div className="max-w-7xl mx-auto bg-[#E8EEF6] rounded-[32px] p-12 md:p-20 text-center flex flex-col items-center">
          <motion.div 
            animate={{ 
              rotate: [3, 6, 3],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="mb-8"
          >
            <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-8">
              <path d="M4 32C2.9 32 1.95833 31.6083 1.175 30.825C0.391667 30.0417 0 29.1 0 28V4C0 2.9 0.391667 1.95833 1.175 1.175C1.95833 0.391667 2.9 0 4 0H36C37.1 0 38.0417 0.391667 38.825 1.175C39.6083 1.95833 40 2.9 40 4V28C40 29.1 39.6083 30.0417 38.825 30.825C38.0417 31.6083 37.1 32 36 32H4ZM20 18L4 8V28H36V8L20 18ZM20 14L36 4H4L20 14ZM4 8V4V8V28V8Z" fill="#005CBD"/>
            </svg>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Get Travel Deals Directly</h2>
          <p className="text-gray-500 mb-10 max-w-md font-medium leading-relaxed">
            Subscribe to our newsletter and get early access to hidden gems and seasonal discounts. No spam, only adventure.
          </p>
          <div className="w-full max-w-xl flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-white border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
            />
            <button 
              onClick={() => addNotification("Subscribed successfully! You're on the list.")}
              className="bg-[#006CE4] text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
            >
              Subscribe Now
            </button>
          </div>
          <p className="mt-6 text-xs text-gray-400 font-medium tracking-wide">
            By subscribing, you agree to our <a href="#" className="underline hover:text-gray-600">Terms of Service</a> and <a href="#" className="underline hover:text-gray-600">Privacy Policy</a>.
          </p>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-white px-6 pt-16 pb-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-6 lg:col-span-5"
          >
            <div className="text-2xl font-bold text-[#1A1A1A] mb-8">T-Goda</div>
            <p className="text-[#727784] text-lg leading-relaxed mb-10 max-w-sm">
              Making world travel accessible, affordable, and delightful for everyone since 2024. Your journey starts here.
            </p>
            <p className="text-[#727784] text-[15px] mb-10">
              © 2024 T-Goda Booking. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <a href="#" className="text-[#D1D5DB] hover:text-[#BCC1C4] transition-all">
                <Facebook className="w-9 h-9 fill-current" />
              </a>
              <a href="#" className="text-[#D1D5DB] hover:text-[#BCC1C4] transition-all">
                <Instagram className="w-8 h-8" />
              </a>
              <a href="#" className="text-[#D1D5DB] hover:text-[#BCC1C4] transition-all">
                <Twitter className="w-9 h-9 fill-current" />
              </a>
            </div>
          </motion.div>
          
          {/* Links Columns */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2 lg:col-span-2 md:ml-auto"
          >
            <h5 className="font-bold text-[#1A1A1A] mb-8 text-lg">Company</h5>
            <ul className="space-y-6 text-[17px] text-[#727784]">
              <li><a href="#" className="hover:text-[#006CE4] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#006CE4] transition-colors">Careers</a></li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 lg:col-span-2 md:ml-auto"
          >
            <h5 className="font-bold text-[#1A1A1A] mb-8 text-lg">Support</h5>
            <ul className="space-y-6 text-[17px] text-[#727784]">
              <li><a href="#" className="hover:text-[#006CE4] transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-[#006CE4] transition-colors">Mobile App</a></li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 lg:col-span-3 lg:pl-10 md:ml-auto"
          >
            <h5 className="font-bold text-[#1A1A1A] mb-8 text-lg">Legal</h5>
            <ul className="space-y-6 text-[17px] text-[#727784]">
              <li><a href="#" className="hover:text-[#006CE4] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#006CE4] transition-colors">Terms of Service</a></li>
            </ul>
          </motion.div>
        </div>
      </footer>
    </div>
      }
      />
      <Route path="/page2" element={<Page2 />} />
      <Route path="/page3" element={<Page3 />} />
    </Routes>
  );
}
