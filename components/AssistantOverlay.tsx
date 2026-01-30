
import React, { useEffect, useState } from 'react';
import { SECTION_BRIEFINGS } from '../constants';

interface AssistantOverlayProps {
  activeSection: string;
}

export const AssistantOverlay: React.FC<AssistantOverlayProps> = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [briefing, setBriefing] = useState('');

  useEffect(() => {
    if (activeSection && SECTION_BRIEFINGS[activeSection]) {
      setBriefing(SECTION_BRIEFINGS[activeSection]);
      setIsOpen(true);
      const timer = setTimeout(() => setIsOpen(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [activeSection]);

  if (!briefing) return null;

  return (
    <div 
      className={`fixed top-12 right-12 z-[200] w-80 bg-black/80 border border-[#00ff41]/30 backdrop-blur-md p-6 shadow-[0_0_30px_rgba(0,255,65,0.1)] transition-all duration-700 transform ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}
    >
      <div className="flex items-center justify-between mb-4 border-b border-[#00ff41]/20 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse"></div>
          <span className="mono text-[10px] uppercase tracking-widest text-[#00ff41]">SUDO_VOICE</span>
        </div>
        <div className="text-[8px] mono text-[#00ff41]/40 uppercase tracking-tighter">Encrypted_Link</div>
      </div>
      
      <p className="text-sm font-light text-white leading-relaxed italic">
        {briefing}
      </p>
      
      <div className="mt-4 flex justify-between items-center">
        <div className="flex gap-1">
          <div className="w-3 h-0.5 bg-[#00ff41]/40"></div>
          <div className="w-3 h-0.5 bg-[#00ff41]/10"></div>
          <div className="w-3 h-0.5 bg-[#00ff41]/10"></div>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          className="mono text-[8px] uppercase tracking-widest text-[#00ff41]/50 hover:text-[#00ff41] transition-colors"
        >
          CLOSE_UPLINK
        </button>
      </div>
    </div>
  );
};
