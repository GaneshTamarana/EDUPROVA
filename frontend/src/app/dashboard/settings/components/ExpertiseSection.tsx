"use client"

import React, { useState } from "react"
import { Code2, Layers, BookOpen, X, Plus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export function ExpertiseSection() {
    // Skills State
    const [primarySkills, setPrimarySkills] = useState<string[]>(["Java", "Python", "Backend", "Full Stack"])
    const [secondarySkills, setSecondarySkills] = useState<string[]>(["Docker", "AWS", "System Design"])

    // Input State
    const [activeInput, setActiveInput] = useState<'primary' | 'secondary' | null>(null)
    const [inputValue, setInputValue] = useState("")

    // Preferences State
    const [teachingLevels, setTeachingLevels] = useState({
        "Beginner": true,
        "Intermediate": true,
        "Advanced": true
    })
    const [teachingStyle, setTeachingStyle] = useState("Practical / Hands-on")

    // Handlers
    const handleAddSkill = (type: 'primary' | 'secondary') => {
        if (!inputValue.trim()) return

        if (type === 'primary') {
            if (!primarySkills.includes(inputValue.trim())) {
                setPrimarySkills([...primarySkills, inputValue.trim()])
            }
        } else {
            if (!secondarySkills.includes(inputValue.trim())) {
                setSecondarySkills([...secondarySkills, inputValue.trim()])
            }
        }
        setInputValue("")
        setActiveInput(null)
    }

    const handleRemoveSkill = (type: 'primary' | 'secondary', skillToRemove: string) => {
        if (type === 'primary') {
            setPrimarySkills(primarySkills.filter(skill => skill !== skillToRemove))
        } else {
            setSecondarySkills(secondarySkills.filter(skill => skill !== skillToRemove))
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent, type: 'primary' | 'secondary') => {
        if (e.key === 'Enter') {
            e.preventDefault()
            handleAddSkill(type)
        } else if (e.key === 'Escape') {
            setActiveInput(null)
            setInputValue("")
        }
    }

    const toggleLevel = (level: string) => {
        setTeachingLevels(prev => ({
            ...prev,
            [level as keyof typeof prev]: !prev[level as keyof typeof prev]
        }))
    }

    return (
        <section id="expertise" className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-100 rounded-lg">
                    <Code2 className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Expertise & Teaching Scope</h2>
                    <p className="text-sm text-slate-500">Highlight your skills and teaching preferences.</p>
                </div>
            </div>

            <div className="space-y-8">
                {/* Primary Expertise */}
                <div className="space-y-4">
                    <label className="text-sm font-medium text-slate-900">Primary Expertise</label>
                    <div className="flex flex-wrap gap-2">
                        {primarySkills.map(skill => (
                            <Badge key={skill} className="bg-purple-50 text-purple-700 hover:bg-purple-100 border-purple-200 pl-3 pr-1.5 py-1 text-sm flex items-center gap-1 group transition-all">
                                {skill}
                                <button
                                    onClick={() => handleRemoveSkill('primary', skill)}
                                    className="p-0.5 hover:bg-purple-200 rounded-full text-purple-400 hover:text-purple-700 opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </Badge>
                        ))}

                        {activeInput === 'primary' ? (
                            <div className="w-32">
                                <Input
                                    autoFocus
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(e, 'primary')}
                                    onBlur={() => handleAddSkill('primary')}
                                    className="h-7 text-sm px-2 py-0"
                                    placeholder="Add skill..."
                                />
                            </div>
                        ) : (
                            <Badge
                                variant="outline"
                                onClick={() => { setActiveInput('primary'); setInputValue("") }}
                                className="border-dashed border-slate-300 text-slate-500 hover:bg-slate-50 hover:text-slate-800 cursor-pointer gap-1 transition-colors"
                            >
                                <Plus className="w-3 h-3" /> Add Skill
                            </Badge>
                        )}
                    </div>
                </div>

                {/* Secondary Skills */}
                <div className="space-y-4">
                    <label className="text-sm font-medium text-slate-900">Secondary Skills (Optional)</label>
                    <div className="flex flex-wrap gap-2">
                        {secondarySkills.map(skill => (
                            <Badge key={skill} variant="secondary" className="pl-3 pr-1.5 py-1 text-sm flex items-center gap-1 group transition-all">
                                {skill}
                                <button
                                    onClick={() => handleRemoveSkill('secondary', skill)}
                                    className="p-0.5 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-700 opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </Badge>
                        ))}

                        {activeInput === 'secondary' ? (
                            <div className="w-32">
                                <Input
                                    autoFocus
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(e, 'secondary')}
                                    onBlur={() => handleAddSkill('secondary')}
                                    className="h-7 text-sm px-2 py-0"
                                    placeholder="Add skill..."
                                />
                            </div>
                        ) : (
                            <Badge
                                variant="outline"
                                onClick={() => { setActiveInput('secondary'); setInputValue("") }}
                                className="border-dashed border-slate-300 text-slate-500 hover:bg-slate-50 hover:text-slate-800 cursor-pointer gap-1 transition-colors"
                            >
                                <Plus className="w-3 h-3" /> Add Skill
                            </Badge>
                        )}
                    </div>
                </div>

                <div className="h-[1px] w-full bg-slate-100" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Teaching Levels */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <Layers className="w-4 h-4 text-slate-500" />
                            <label className="text-sm font-medium text-slate-900">Teaching Levels Supported</label>
                        </div>
                        <div className="space-y-2">
                            {Object.entries(teachingLevels).map(([level, isChecked]) => (
                                <label key={level} className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${isChecked ? 'bg-blue-50 border-blue-200' : 'hover:bg-slate-50 border-slate-200'}`}>
                                    <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() => toggleLevel(level)}
                                        className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 accent-blue-600"
                                    />
                                    <span className={`text-sm font-medium ${isChecked ? 'text-blue-700' : 'text-slate-700'}`}>{level}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Teaching Style */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <BookOpen className="w-4 h-4 text-slate-500" />
                            <label className="text-sm font-medium text-slate-900">Teaching Style</label>
                        </div>
                        <div className="space-y-2">
                            {["Practical / Hands-on", "Conceptual / Theory", "Interview Preparation"].map(style => {
                                const isSelected = teachingStyle === style
                                return (
                                    <label key={style} className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${isSelected ? 'bg-purple-50 border-purple-200' : 'hover:bg-slate-50 border-slate-200'}`}>
                                        <input
                                            type="radio"
                                            name="teachingStyle"
                                            checked={isSelected}
                                            onChange={() => setTeachingStyle(style)}
                                            className="w-4 h-4 text-purple-600 border-slate-300 focus:ring-purple-500 accent-purple-600"
                                        />
                                        <span className={`text-sm font-medium ${isSelected ? 'text-purple-700' : 'text-slate-700'}`}>{style}</span>
                                    </label>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
