import React from 'react';
import { Target, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface OptionalFieldsProps {
    targetRole: string;
    setTargetRole: (val: string) => void;
    targetCompany: string;
    setTargetCompany: (val: string) => void;
}

export const OptionalFields: React.FC<OptionalFieldsProps> = ({
    targetRole,
    setTargetRole,
    targetCompany,
    setTargetCompany
}) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                    Target Role
                </label>
                <div className="relative">
                    <Target className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="e.g. Senior Frontend Dev"
                        value={targetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                        className="pl-9 bg-white border-slate-200 h-11 rounded-xl focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                    Target Company
                </label>
                <div className="relative">
                    <Building2 className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="e.g. Google, Startup..."
                        value={targetCompany}
                        onChange={(e) => setTargetCompany(e.target.value)}
                        className="pl-9 bg-white border-slate-200 h-11 rounded-xl focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>
        </div>
    );
};
