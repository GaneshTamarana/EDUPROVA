import React, { useState } from 'react';
import { Play, Pause, Check, Volume2, Sparkles, User } from 'lucide-react';

interface InterviewerCardProps {
    id: string;
    name: string;
    description: string;
    isSelected: boolean;
    isPlaying: boolean;
    onSelect: () => void;
    onPlay: (e: React.MouseEvent) => void;
}

export const InterviewerCard: React.FC<InterviewerCardProps> = ({
    id,
    name,
    description,
    isSelected,
    isPlaying,
    onSelect,
    onPlay
}) => {
    const [isHovered, setIsHovered] = useState(false);

    // Color Configurations based on ID
    // Color Configurations based on ID or fallback
    const theme = id === 'female' || id === '21m00Tcm4TlvDq8ikWAM' // Rachel ID
        ? {
            // Cyan/Teal/Blue (Female/Rachel)
            gradient: "from-cyan-400 via-blue-400 to-indigo-400",
            bgSelected: "bg-cyan-50/40",
            borderSelected: "border-cyan-500",
            glow: "shadow-cyan-500/20",
            ring: "ring-cyan-500",
            text: "text-cyan-600",
            iconBg: "bg-cyan-100",
            buttonHover: "hover:bg-cyan-50 hover:text-cyan-600 hover:border-cyan-200"
        }
        : {
            // Indigo/Blue/Purple (Male/Others)
            gradient: "from-blue-500 via-indigo-500 to-purple-500",
            bgSelected: "bg-indigo-50/40",
            borderSelected: "border-indigo-500",
            glow: "shadow-indigo-500/20",
            ring: "ring-indigo-500",
            text: "text-indigo-600",
            iconBg: "bg-indigo-100",
            buttonHover: "hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200"
        };

    return (
        <div
            onClick={onSelect}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`
                relative group cursor-pointer rounded-3xl p-6 md:p-8 flex flex-col items-center gap-6 transition-all duration-500 ease-out border-2 overflow-hidden
                ${isSelected
                    ? `${theme.borderSelected} ${theme.bgSelected} ${theme.glow} shadow-2xl scale-[1.02] ring-1 ${theme.ring}`
                    : "border-slate-100 bg-white hover:border-slate-200 hover:shadow-xl hover:-translate-y-1"
                }
            `}
        >
            {/* Background Aura (Selected State) */}
            <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-0 transition-opacity duration-700 pointer-events-none ${isSelected ? 'opacity-[0.03]' : ''}`} />

            {/* Selection Checkmark */}
            <div className={`
                absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 transform scale-0
                ${isSelected ? 'bg-gradient-to-tr from-slate-900 to-slate-700 text-white scale-100 shadow-lg' : ''}
            `}>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>

            {/* Avatar Section */}
            <div className="relative">
                {/* Dynamic Rings */}
                <div className={`
                    absolute inset-0 rounded-full border border-current opacity-20 scale-100 transition-all duration-1000
                    ${isSelected ? `${theme.text} animate-ping-slow opacity-30` : 'hidden'}
                `} />
                <div className={`
                    relative w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center shadow-xl transition-transform duration-500
                    ${isHovered ? 'scale-105' : 'scale-100'}
                    bg-gradient-to-br ${theme.gradient}
                `}>
                    <User className="w-12 h-12 md:w-14 md:h-14 text-white opacity-90" />

                    {/* Gloss Overlay */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/10 to-transparent" />
                    <div className="absolute top-0 left-0 w-full h-full rounded-full bg-gradient-to-b from-white/20 to-transparent opacity-50" />
                </div>

                {/* Playing Indicator Badge */}
                {isPlaying && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-lg border border-slate-100 flex items-center gap-1.5 animate-in fade-in slide-in-from-bottom-2">
                        <span className="relative flex h-2 w-2">
                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.iconBg} bg-current`}></span>
                            <span className={`relative inline-flex rounded-full h-2 w-2 ${theme.text} bg-current`}></span>
                        </span>
                        <span className="text-[10px] font-bold text-slate-600 tracking-wide uppercase">Speaking</span>
                    </div>
                )}
            </div>

            {/* Text Content */}
            <div className="text-center space-y-1 relative z-10">
                <h3 className="text-2xl font-bold text-slate-800 tracking-tight">{name}</h3>
                <p className="text-sm font-medium text-slate-500">{description}</p>
            </div>

            {/* Audio Playback UI */}
            <div className="w-full mt-2">
                <button
                    onClick={onPlay}
                    className={`
                        w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 group/btn
                        ${theme.buttonHover}
                        ${isPlaying ? 'border-slate-300 bg-slate-50' : ''}
                    `}
                >
                    <div className="flex items-center gap-3">
                        <div className={`
                            w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300
                            ${isPlaying ? theme.iconBg + ' ' + theme.text : 'bg-slate-100 text-slate-500 group-hover/btn:bg-white group-hover/btn:shadow-sm'}
                        `}>
                            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />}
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-xs font-bold text-slate-700 group-hover/btn:text-slate-900 transition-colors">Voice Sample</span>
                            <span className="text-[10px] text-slate-400 font-medium">0:05 Preview</span>
                        </div>
                    </div>
                    <div>
                        {isPlaying ? (
                            <div className="flex gap-0.5 items-end h-4">
                                {[1, 2, 3, 4, 3, 2].map((h, i) => (
                                    <div key={i} className={`w-0.5 rounded-full ${theme.text} bg-current animate-music-bar`} style={{ height: `${h * 4}px`, animationDelay: `${i * 0.1}s` }} />
                                ))}
                            </div>
                        ) : (
                            <Volume2 className="w-4 h-4 text-slate-400 group-hover/btn:text-slate-600 transition-colors" />
                        )}
                    </div>
                </button>
            </div>
        </div>
    );
};
