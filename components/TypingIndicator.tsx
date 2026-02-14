
import React from 'react';
import { ASSETS } from '../constants';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-start gap-2 mb-4 message-enter">
      <img 
        src={ASSETS.AVATAR} 
        alt="Atendente" 
        className="w-8 h-8 rounded-full shadow-sm border border-slate-100 object-cover"
      />
      <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-1">
        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full dot-flashing dot-flashing-1"></div>
        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full dot-flashing dot-flashing-2"></div>
        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full dot-flashing dot-flashing-3"></div>
      </div>
    </div>
  );
};
