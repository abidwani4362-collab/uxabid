import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Truck, AlertTriangle, CheckCircle2, Clock, MapPin, 
  Plane, Calendar, Users, Activity, Gauge, Flame, 
  Sparkles, ShieldCheck, ChevronRight, RefreshCw, Cpu, Layers
} from 'lucide-react';

interface PreviewProps {
  type: 'logistics-dispatch' | 'travel-itinerary' | 'scada-telemetry' | 'health-config';
  accentColor: string;
}

export const ProjectPreview: React.FC<PreviewProps> = ({ type }) => {
  // FASTBEETLE INTERACTIVE STATE
  const [selectedRoute, setSelectedRoute] = useState<string>('EXP-4029');
  const [batchResolved, setBatchResolved] = useState<boolean>(false);

  // TRAVELLIO INTERACTIVE STATE
  const [activeDay, setActiveDay] = useState<number>(1);
  const [offlineCached, setOfflineCached] = useState<boolean>(true);

  // SCADA FACTORY INTERACTIVE STATE
  const [lineSpeed, setLineSpeed] = useState<number>(84);
  const [alarmSilenced, setAlarmSilenced] = useState<boolean>(false);

  // MULTIVITAMIN INTERACTIVE STATE
  const [activeIngredient, setActiveIngredient] = useState<string>('D3_K2');

  if (type === 'logistics-dispatch') {
    return (
      <div className="w-full bg-[#18181B] text-[#F4F4F5] rounded-none border border-[#27272A] p-4 sm:p-6 font-mono text-xs shadow-xl overflow-hidden select-none">
        {/* Top Console Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-[#27272A] mb-4 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-white font-semibold tracking-wider">FASTBEETLE DISPATCH OS</span>
            <span className="text-[#71717A] bg-[#27272A] px-1.5 py-0.5 rounded text-[10px]">LIVE CLOUD SYNC</span>
          </div>
          <div className="flex items-center gap-3 text-[#A1A1AA] text-[10px]">
            <span>HUB: <strong>NORTH-SECTOR-04</strong></span>
            <span>QUEUE: <strong>1,420 ACTIVE</strong></span>
          </div>
        </div>

        {/* Triage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Left: Exception Queue */}
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center justify-between text-[10px] text-[#A1A1AA] uppercase tracking-wider pb-1">
              <span>PRIORITY EXCEPTIONS (SLA RISK)</span>
              <span className="text-[#FF5A36]">{batchResolved ? '0 PENDING' : '2 CRITICAL'}</span>
            </div>

            <div
              onClick={() => setSelectedRoute('EXP-4029')}
              className={`p-2.5 border transition-all cursor-pointer ${
                selectedRoute === 'EXP-4029'
                  ? 'bg-[#27272A] border-[#FF5A36]'
                  : 'bg-[#1C1C1F] border-[#27272A] hover:border-[#3F3F46]'
              }`}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-bold text-[#FF5A36] flex items-center gap-1">
                  <AlertTriangle size={11} /> EXP-4029
                </span>
                <span className="text-amber-400 font-medium">SLA: 28 min</span>
              </div>
              <p className="text-[11px] text-white mt-1">Himalayan Pass Highway 1A Blockage</p>
              <div className="flex items-center justify-between mt-2 text-[10px] text-[#71717A]">
                <span>Manifest: 42 Parcels</span>
                <span className="text-emerald-400 font-medium">Bypass Available</span>
              </div>
            </div>

            <div
              onClick={() => setSelectedRoute('EXP-5188')}
              className={`p-2.5 border transition-all cursor-pointer ${
                selectedRoute === 'EXP-5188'
                  ? 'bg-[#27272A] border-[#FF5A36]'
                  : 'bg-[#1C1C1F] border-[#27272A] hover:border-[#3F3F46]'
              }`}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-bold text-amber-400 flex items-center gap-1">
                  <Clock size={11} /> EXP-5188
                </span>
                <span className="text-[#A1A1AA]">SLA: 44 min</span>
              </div>
              <p className="text-[11px] text-white mt-1">Valley Depot Handover Delay</p>
              <div className="flex items-center justify-between mt-2 text-[10px] text-[#71717A]">
                <span>Manifest: 18 Parcels</span>
                <span className="text-[#A1A1AA]">Driver Idle</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Spatial Decision Deck */}
          <div className="md:col-span-7 bg-[#1C1C1F] border border-[#27272A] p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[10px] pb-2 border-b border-[#27272A]">
                <span className="text-[#A1A1AA]">RESOLVING: <strong className="text-white">{selectedRoute}</strong></span>
                <span className="text-emerald-400 font-medium">CONFIDENCE: 98.4%</span>
              </div>

              {/* Geo Corridor Visualization */}
              <div className="my-3 p-3 bg-[#121214] border border-[#27272A] rounded relative">
                <div className="flex items-center justify-between text-[10px] text-[#A1A1AA] mb-2">
                  <span className="flex items-center gap-1"><MapPin size={10} className="text-[#FF5A36]" /> Srinagar Hub</span>
                  <span className="flex items-center gap-1"><Truck size={10} className="text-emerald-400" /> Reroute Corridor B</span>
                  <span>Leh Station</span>
                </div>
                <div className="w-full bg-[#27272A] h-1.5 rounded-full overflow-hidden relative">
                  <div className="bg-[#FF5A36] h-full w-2/5"></div>
                  <div className="bg-emerald-400 h-full w-3/5 absolute top-0 left-2/5"></div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] text-[#71717A]">
                  <span>Est. Time Delta: +12 min</span>
                  <span className="text-emerald-400">Zero Consignment Spoilage</span>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-2 border-t border-[#27272A] flex items-center justify-between gap-2">
              <span className="text-[10px] text-[#A1A1AA]">Command: ⌘B</span>
              <button
                onClick={() => setBatchResolved(!batchResolved)}
                className={`px-3 py-1.5 text-[11px] font-semibold transition-colors flex items-center gap-1.5 ${
                  batchResolved
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#FF5A36] text-white hover:bg-[#E04825]'
                }`}
              >
                {batchResolved ? (
                  <>
                    <CheckCircle2 size={12} />
                    <span>REROUTE APPLIED</span>
                  </>
                ) : (
                  <>
                    <RefreshCw size={12} />
                    <span>ONE-CLICK BATCH REROUTE (42 PARCELS)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'travel-itinerary') {
    return (
      <div className="w-full bg-[#FFFFFF] text-[#111111] rounded-none border border-[#DDDDD8] p-4 sm:p-6 text-xs shadow-xl select-none font-sans">
        {/* Top Itinerary Navigation */}
        <div className="flex items-center justify-between pb-3 border-b border-[#EBEBE6] mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-base text-[#111111]">Tokyo & Kyoto Expedition</span>
              <span className="font-mono text-[10px] bg-[#F7F7F5] border border-[#DDDDD8] px-2 py-0.5 text-[#555555]">
                AUTUMN 2025
              </span>
            </div>
            <p className="text-[11px] text-[#666666] mt-0.5">8 Days · 4 Travelers · Seamless Offline Sync</p>
          </div>

          {/* Offline Toggle Pill */}
          <button
            onClick={() => setOfflineCached(!offlineCached)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-mono transition-colors border ${
              offlineCached
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-[#F7F7F5] text-[#777777] border-[#DDDDD8]'
            }`}
          >
            <ShieldCheck size={12} className={offlineCached ? 'text-emerald-600' : ''} />
            <span>{offlineCached ? 'OFFLINE READY (100%)' : 'SYNCING...'}</span>
          </button>
        </div>

        {/* Days Tabs */}
        <div className="flex items-center gap-2 pb-3 border-b border-[#EBEBE6] text-xs font-mono">
          {[1, 2, 3, 4].map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-3 py-1 transition-colors border ${
                activeDay === day
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#F7F7F5] text-[#666666] border-[#DDDDD8] hover:border-[#999999]'
              }`}
            >
              DAY 0{day} · {day === 1 ? 'SHINJUKU' : day === 2 ? 'SHIBUYA' : day === 3 ? 'HAKONE' : 'KYOTO'}
            </button>
          ))}
        </div>

        {/* Dynamic Elastic Spine */}
        <div className="py-3 space-y-2.5 font-sans">
          {/* Card 1: Flight */}
          <div className="p-3 bg-[#F7F7F5] border border-[#DDDDD8] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-white border border-[#DDDDD8] flex items-center justify-center text-[#111111]">
                <Plane size={15} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-[#111111]">JL 005 · Tokyo Haneda (HND)</span>
                  <span className="font-mono text-[9px] bg-emerald-100 text-emerald-800 px-1 rounded">ON TIME</span>
                </div>
                <span className="text-[11px] text-[#666666]">Terminal 3 · Gate 114 · Carousel 4</span>
              </div>
            </div>
            <div className="text-right font-mono text-xs">
              <span className="font-medium text-[#111111]">14:35 JST</span>
            </div>
          </div>

          {/* Transit Buffer Indicator */}
          <div className="flex items-center justify-center gap-2 py-0.5 text-[10px] font-mono text-[#888888]">
            <div className="h-[1px] w-12 bg-[#DDDDD8]"></div>
            <span>22 MIN WALKING TRANSIT · WEATHER: 19°C CLEAR</span>
            <div className="h-[1px] w-12 bg-[#DDDDD8]"></div>
          </div>

          {/* Card 2: Hotel */}
          <div className="p-3 bg-white border border-[#DDDDD8] flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#111111] text-white flex items-center justify-center">
                <MapPin size={15} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-[#111111]">Trunk Hotel Yoyogi Park</span>
                  <span className="font-mono text-[9px] bg-[#FF5A36]/10 text-[#FF5A36] px-1 rounded">CHECK-IN CONFIRMED</span>
                </div>
                <span className="text-[11px] text-[#666666]">Reservation #TRK-8812 · Room Balcony Suite</span>
              </div>
            </div>
            <div className="text-right font-mono text-xs">
              <span className="font-medium text-[#111111]">16:00 JST</span>
            </div>
          </div>
        </div>

        {/* Collaborative Decision Bar */}
        <div className="mt-1 pt-2.5 border-t border-[#EBEBE6] flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-2 text-[#666666]">
            <Users size={13} className="text-[#111111]" />
            <span>4 Travelers Active</span>
          </div>
          <span className="font-mono text-[10px] text-[#FF5A36]">ELASTIC TIMELINE ENGINE</span>
        </div>
      </div>
    );
  }

  if (type === 'scada-telemetry') {
    return (
      <div className="w-full bg-[#121214] text-[#E4E4E7] rounded-none border border-[#27272A] p-4 sm:p-6 font-mono text-xs shadow-xl select-none">
        {/* SCADA Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#27272A] mb-3 text-[11px]">
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-[#FF5A36]" />
            <span className="text-white font-bold tracking-wider">APEX SCADA HMI · LINE 04</span>
            <span className="text-[#A1A1AA] bg-[#27272A] px-1.5 py-0.5 rounded text-[9px]">ISA-101 COMPLIANT</span>
          </div>
          <div className="flex items-center gap-3 text-[10px]">
            <span className="text-emerald-400">UPTIME: 99.98%</span>
            <span className="text-[#71717A]">CYCLE: 14.2s</span>
          </div>
        </div>

        {/* Telemetry Sensor Array */}
        <div className="grid grid-cols-3 gap-2.5 mb-3">
          <div className="p-2.5 bg-[#18181B] border border-[#27272A]">
            <div className="flex items-center justify-between text-[10px] text-[#A1A1AA]">
              <span>ZONE 1 THERMAL</span>
              <Flame size={11} className="text-amber-400" />
            </div>
            <div className="text-lg font-bold text-white mt-1">428.4 °C</div>
            <div className="text-[9px] text-emerald-400 mt-0.5">NOMINAL (±1.2%)</div>
          </div>

          <div className="p-2.5 bg-[#18181B] border border-[#27272A]">
            <div className="flex items-center justify-between text-[10px] text-[#A1A1AA]">
              <span>HYDRAULIC BAR</span>
              <Gauge size={11} className="text-blue-400" />
            </div>
            <div className="text-lg font-bold text-white mt-1">184.6 PSI</div>
            <div className="text-[9px] text-emerald-400 mt-0.5">STEADY STATE</div>
          </div>

          <div className="p-2.5 bg-[#18181B] border border-[#27272A]">
            <div className="flex items-center justify-between text-[10px] text-[#A1A1AA]">
              <span>THROUGHPUT</span>
              <Activity size={11} className="text-emerald-400" />
            </div>
            <div className="text-lg font-bold text-white mt-1">{lineSpeed}%</div>
            <div className="text-[9px] text-emerald-400 mt-0.5">1,240 UNITS/HR</div>
          </div>
        </div>

        {/* Interactive Line Speed Control */}
        <div className="p-3 bg-[#18181B] border border-[#27272A] mb-3">
          <div className="flex items-center justify-between text-[10px] text-[#A1A1AA] mb-1.5">
            <span>CONVEYOR FEED ACCELERATION</span>
            <span className="text-white font-bold">{lineSpeed}% SPEED</span>
          </div>
          <input
            type="range"
            min="40"
            max="100"
            value={lineSpeed}
            onChange={(e) => setLineSpeed(Number(e.target.value))}
            className="w-full accent-[#FF5A36] h-1.5 bg-[#27272A] rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-[#71717A] mt-1">
            <span>40% Safety Margin</span>
            <span>80% Optimal</span>
            <span>100% Max Rated</span>
          </div>
        </div>

        {/* Safety Interlock Bar */}
        <div className="pt-2 border-t border-[#27272A] flex items-center justify-between text-[10px]">
          <span className="text-[#A1A1AA]">STATUS: <strong className="text-emerald-400">NORMAL OPERATION</strong></span>
          <button
            onClick={() => setAlarmSilenced(!alarmSilenced)}
            className={`px-2.5 py-1 text-[10px] border transition-colors ${
              alarmSilenced
                ? 'bg-amber-900/40 text-amber-300 border-amber-600'
                : 'bg-[#27272A] text-[#A1A1AA] border-[#3F3F46] hover:text-white'
            }`}
          >
            {alarmSilenced ? 'ALARM SUPPRESSED (12M)' : 'TEST AUDIBLE INTERLOCK'}
          </button>
        </div>
      </div>
    );
  }

  // MULTIVITAMIN CONFIGURATOR
  return (
    <div className="w-full bg-[#FFFFFF] text-[#111111] rounded-none border border-[#DDDDD8] p-4 sm:p-6 text-xs shadow-xl select-none font-sans">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#EBEBE6] mb-3">
        <div>
          <span className="font-serif italic text-base text-[#111111]">Personalized Daily Micronutrient Pack</span>
          <p className="text-[11px] text-[#666666]">Bioavailability mechanism & transparent clinical sourcing</p>
        </div>
        <span className="font-mono text-[10px] bg-[#FF5A36]/10 text-[#FF5A36] px-2 py-0.5 font-medium">
          CLINICAL GRADE
        </span>
      </div>

      {/* Interactive Ingredient Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        {[
          { id: 'D3_K2', name: 'Vitamin D3 + K2', dose: '5,000 IU', origin: 'Nottingham, UK' },
          { id: 'MAG', name: 'Magnesium Glycinate', dose: '320 mg', origin: 'Utah Salt Flats' },
          { id: 'OMEGA', name: 'Micro-Algae Omega-3', dose: '600 mg', origin: 'Nova Scotia' },
          { id: 'B_COMPLEX', name: 'Methylated Folate', dose: '800 mcg', origin: 'Basel, Switzerland' }
        ].map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveIngredient(item.id)}
            className={`p-2.5 border transition-all cursor-pointer ${
              activeIngredient === item.id
                ? 'bg-[#F7F7F5] border-[#111111]'
                : 'bg-white border-[#EBEBE6] hover:border-[#CCCCCC]'
            }`}
          >
            <div className="font-semibold text-xs text-[#111111]">{item.name}</div>
            <div className="font-mono text-[10px] text-[#FF5A36] mt-0.5">{item.dose}</div>
            <div className="text-[9px] text-[#888888] mt-1">{item.origin}</div>
          </div>
        ))}
      </div>

      {/* Ingredient Bioavailability Spec Drawer */}
      <div className="p-3 bg-[#F7F7F5] border border-[#DDDDD8] mb-3">
        <div className="flex items-center justify-between text-[11px] pb-1.5 border-b border-[#EBEBE6]">
          <span className="font-medium text-[#111111]">
            Active Compound: {activeIngredient === 'D3_K2' ? 'Cholecalciferol + Menaquinone-7' : activeIngredient === 'MAG' ? 'Bisglycinate Chelate' : activeIngredient === 'OMEGA' ? 'DHA + EPA Vegan Phospholipid' : 'Quatrefolic® 5-MTHF'}
          </span>
          <span className="font-mono text-[10px] text-emerald-700">99.4% Purity Verified</span>
        </div>
        <p className="text-[11px] text-[#555555] mt-2 leading-relaxed">
          Micro-encapsulated in cold-pressed virgin olive oil to maximize lipophilic absorption across the intestinal mucosal barrier without synthetic emulsifiers.
        </p>
      </div>

      {/* Subscription Footer Bar */}
      <div className="pt-2 border-t border-[#EBEBE6] flex items-center justify-between text-[11px]">
        <span className="text-[#666666]">Deliver every 30 days · Free pause or cancellation</span>
        <span className="font-mono text-[10px] text-[#111111] font-semibold">FORMULATION #884-A</span>
      </div>
    </div>
  );
};
