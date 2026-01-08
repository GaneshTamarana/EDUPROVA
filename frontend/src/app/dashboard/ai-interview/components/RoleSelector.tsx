import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Laptop } from 'lucide-react';

interface RoleSelectorProps {
    role: string;
    setRole: (val: string) => void;
    customRole: string;
    setCustomRole: (val: string) => void;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({ role, setRole, customRole, setCustomRole }) => {
    // Sub-options for Programming Languages
    const languages = ["Java", "Python", "JavaScript"];

    return (
        <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Laptop className="w-4 h-4 text-purple-600" />
                Select Domain <span className="text-red-500">*</span>
            </label>
            <Select value={role} onValueChange={(val) => {
                setRole(val);
                if (val !== 'Programming languages' && val !== 'Other') {
                    setCustomRole("");
                }
            }}>
                <SelectTrigger className="w-full bg-white border-slate-200 h-12 rounded-xl focus:ring-2 focus:ring-purple-500/20">
                    <SelectValue placeholder="Choose a domain..." />
                </SelectTrigger>
                <SelectContent className="rounded-xl shadow-lg border-slate-100">
                    <SelectItem value="Frontend Development">Frontend Development</SelectItem>
                    <SelectItem value="Backend Development">Backend Development</SelectItem>
                    <SelectItem value="Full Stack Development">Full Stack Development</SelectItem>
                    <SelectItem value="UI / UX Design">UI / UX Design</SelectItem>
                    <SelectItem value="Software Testing / QA">Software Testing / QA</SelectItem>
                    <SelectItem value="DevOps">DevOps</SelectItem>
                    <SelectItem value="Data Analytics">Data Analytics</SelectItem>
                    <SelectItem value="Programming languages">Programming Languages</SelectItem>
                    <SelectItem value="Product Development">Product Development</SelectItem>
                    <SelectItem value="Other">Other...</SelectItem>
                </SelectContent>
            </Select>

            {role === 'Programming languages' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                    <Textarea
                        placeholder="Enter programming languages (e.g., Java, Python, Javascript)..."
                        value={customRole}
                        onChange={(e) => setCustomRole(e.target.value)}
                        className="w-full min-h-[80px] rounded-xl border-slate-200 focus:border-purple-500 focus:ring-purple-500/20 bg-slate-50/50 resize-none text-sm"
                    />
                </div>
            )}

            {role === 'Other' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                    <Textarea
                        placeholder="Describe your domain..."
                        value={customRole}
                        onChange={(e) => setCustomRole(e.target.value)}
                        className="w-full min-h-[80px] rounded-xl border-slate-200 focus:border-purple-500 focus:ring-purple-500/20 bg-slate-50/50 resize-none text-sm"
                    />
                </div>
            )}
        </div>
    );
};
