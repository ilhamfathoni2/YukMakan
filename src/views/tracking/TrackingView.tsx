"use client";

import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Phone, MessageSquare, ChevronLeft } from 'lucide-react';
import { useOrderStore } from '@/store/useOrderStore';

const MapContainer = dynamic(() => import('./components/MapContainer'), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-surface-container-low animate-pulse" />
});

export const TrackingView = () => {
  const { status, driverName, driverRating, eta } = useOrderStore();

  return (
    <div className="flex flex-col min-h-screen bg-background relative overflow-hidden">
      <div className="flex-1 min-h-[55vh] relative z-0">
        <MapContainer />
        <Link href="/" className="absolute top-12 left-4 z-40 w-12 h-12 bg-surface-container-lowest/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg border border-outline-variant/10">
           <ChevronLeft className="w-6 h-6 text-on-surface" />
        </Link>
      </div>

      <div className="bg-surface-container-lowest rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(140,74,0,0.15)] relative z-20 -mt-10 pt-8 px-5 pb-32 flex flex-col gap-6">
        <div className="mx-auto w-12 h-1.5 bg-outline-variant/30 rounded-full mb-2 -mt-4"></div>
        
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-on-surface">Arriving in <span className="text-primary">{eta}</span></h2>
          <p className="font-body text-sm text-on-surface-variant font-medium mt-1">Your food is on the way!</p>
        </div>

        <div className="flex items-center gap-4 bg-surface-container-low p-4 rounded-3xl border border-outline-variant/10">
          <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-primary/20 bg-surface">
            <Image src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150" alt="Driver" fill className="object-cover" />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-bold text-lg text-on-surface">{driverName}</h3>
            <div className="flex items-center gap-1.5 font-body text-sm text-on-surface-variant mt-0.5">
              <span className="text-secondary-fixed font-bold">★ {driverRating}</span>
              <span>•</span>
              <span>B 1234 XYZ</span>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-transform hover:scale-105 active:scale-95">
              <MessageSquare className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95">
              <Phone className="w-5 h-5" />
            </button>
          </div>
        </div>

        <section>
          <h4 className="font-display font-bold text-lg mb-3 px-1 text-on-surface">Order Timeline</h4>
          <div className="flex flex-col gap-5 px-3">
             <div className="flex items-start gap-4">
               <div className="w-8 flex flex-col items-center">
                 <div className="w-4 h-4 rounded-full border-4 border-primary bg-surface-container-lowest z-10"></div>
                 <div className="w-0.5 h-full min-h-[2rem] bg-primary/30 -mt-1 pt-4"></div>
               </div>
               <div className="pb-2">
                 <p className="font-bold text-on-surface leading-none text-base">On the way to you</p>
                 <p className="text-sm font-medium text-on-surface-variant mt-1.5">14:20 PM</p>
               </div>
             </div>
             
             <div className="flex items-start gap-4">
               <div className="w-8 flex flex-col items-center">
                 <div className="w-3 h-3 rounded-full bg-on-surface-variant/30 mt-0.5 z-10"></div>
                 <div className="w-0.5 h-full min-h-[2rem] bg-outline-variant/30 -mt-1 pt-4"></div>
               </div>
               <div className="pb-2 opacity-50">
                 <p className="font-bold text-on-surface leading-none text-base">Driver arrives at restaurant</p>
                 <p className="text-sm font-medium text-on-surface-variant mt-1.5">14:10 PM</p>
               </div>
             </div>

             <div className="flex items-start gap-4">
               <div className="w-8 flex flex-col items-center">
                 <div className="w-3 h-3 rounded-full bg-on-surface-variant/30 mt-0.5 z-10"></div>
               </div>
               <div className="opacity-50">
                 <p className="font-bold text-on-surface leading-none text-base">Order confirmed</p>
                 <p className="text-sm font-medium text-on-surface-variant mt-1.5">14:05 PM</p>
               </div>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};
