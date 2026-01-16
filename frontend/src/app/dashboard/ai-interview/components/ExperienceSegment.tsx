import React from 'react';
import { Briefcase } from 'lucide-react';

interface ExperienceSegmentProps {
    experience: string;
    setExperience: (val: string) => void;
}

export const ExperienceSegment: React.FC<ExperienceSegmentProps> = ({ experience, setExperience }) => {
    const levels = ['Beginner', 'Intermediate', 'Advanced'];

    return (
        <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-600" />
                Experience Level <span className="text-red-500">*</span>
            </label>
            <div className="flex p-1 bg-slate-100 rounded-xl">
                {levels.map((level) => (
                    <button
                        key={level}
                        onClick={() => setExperience(level)}
                        className={`
                            flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
                            ${experience === level
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                            }
                        `}
                    >
                        {level}
                    </button>
                ))}
            </div>
        </div>
    );
};
