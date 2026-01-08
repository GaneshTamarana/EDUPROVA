"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import {
    Mic,
    Video,
    UploadCloud,
    FileText,
    CheckCircle2,
    X,
    Briefcase,
    Building2,
    ArrowRight,
    Cpu
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// --- Constants ---

const DOMAINS = [
    "Python",
    "Java",
    "JavaScript",
    "Web Development",
    "React",
    "Node.js",
    "Data Structures & Algorithms",
    "Backend Engineering",
    "Full Stack",
    "System Design",
    "DevOps",
    "Data Science"
]

const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"]

// --- Types ---
type InterviewMode = "voice" | "video" | null
type Difficulty = "Beginner" | "Intermediate" | "Advanced" | null

export default function InterviewSetupPage() {
    const router = useRouter()

    // State
    const [mode, setMode] = useState<InterviewMode>(null)
    const [resume, setResume] = useState<File | null>(null)
    const [selectedDomains, setSelectedDomains] = useState<string[]>([])
    const [difficulty, setDifficulty] = useState<Difficulty>(null)
    const [targetCompany, setTargetCompany] = useState("")
    const [targetRole, setTargetRole] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    // Refs
    const fileInputRef = useRef<HTMLInputElement>(null)

    // --- Handlers ---

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setResume(file)
        }
    }

    const toggleDomain = (domain: string) => {
        setSelectedDomains(prev =>
            prev.includes(domain)
                ? prev.filter(d => d !== domain)
                : [...prev, domain]
        )
    }

    const handleStart = async () => {
        setIsLoading(true)

        // Mock API / Processing
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Construct query params
        const params = new URLSearchParams()
        if (mode) params.append("mode", mode)
        params.append("domains", selectedDomains.join(","))
        if (difficulty) params.append("difficulty", difficulty)
        if (targetCompany) params.append("company", targetCompany)
        if (targetRole) params.append("role", targetRole)

        // Navigate
        // Route logic: redirects based on mode
        // Route logic: redirects based on mode
        const baseUrl = mode === "voice"
            ? "/dashboard/ai-interview/voice-interview"
            : "/dashboard/ai-interview/video-interview"

        // For now, let's just push to a generic selection confirmation or session
        // Using the paths from previous context if valid, or just generic
        router.push(`${baseUrl}?${params.toString()}`)
    }

    // Validation
    const isValid = mode !== null && selectedDomains.length > 0 && difficulty !== null

    return (
        <div className="min-h-screen bg-slate-50/50 p-6 md:p-10 font-sans text-slate-900 animate-in fade-in duration-500">
            <div className="max-w-4xl mx-auto space-y-10">

                {/* Hero Section */}
                <header className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm mb-2">
                        <Cpu className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-semibold text-slate-700 uppercase tracking-widest">AI Interview Simulator</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                        Master Your Next Interview
                    </h1>
                    <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                        Practice real-time technical interviews with our advanced AI. Choose your mode, configure your session, and get instant feedback.
                    </p>
                </header>

                {/* Main Config Form */}
                <div className="grid gap-8">

                    {/* 1. Mode Selection */}
                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-slate-800">1. Choose Interview Mode</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Voice Mode */}
                            <div
                                onClick={() => setMode("voice")}
                                className={cn(
                                    "cursor-pointer relative p-6 rounded-2xl border-2 transition-all duration-300 md:hover:scale-[1.02]",
                                    mode === "voice"
                                        ? "bg-white border-blue-600 shadow-xl shadow-blue-100"
                                        : "bg-white border-slate-100 md:hover:border-blue-200 shadow-sm"
                                )}
                            >
                                <div className={cn(
                                    "w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors",
                                    mode === "voice" ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"
                                )}>
                                    <Mic className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold mb-2">Voice Interview</h3>
                                <p className="text-slate-500 text-sm">
                                    Audio-only interaction. Perfect for testing your verbal explanations and technical communication without visual distractions.
                                </p>
                                {mode === "voice" && (
                                    <div className="absolute top-4 right-4 text-blue-600">
                                        <CheckCircle2 className="w-6 h-6 fill-blue-50" />
                                    </div>
                                )}
                            </div>

                            {/* Video Mode */}
                            <div
                                onClick={() => setMode("video")}
                                className={cn(
                                    "cursor-pointer relative p-6 rounded-2xl border-2 transition-all duration-300 md:hover:scale-[1.02]",
                                    mode === "video"
                                        ? "bg-white border-purple-600 shadow-xl shadow-purple-100"
                                        : "bg-white border-slate-100 md:hover:border-purple-200 shadow-sm"
                                )}
                            >
                                <div className={cn(
                                    "w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors",
                                    mode === "video" ? "bg-purple-100 text-purple-600" : "bg-slate-100 text-slate-500"
                                )}>
                                    <Video className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold mb-2">Video Interview</h3>
                                <p className="text-slate-500 text-sm">
                                    Face-to-face simulation. Tests your body language, eye contact, and presence alongside your technical answers.
                                </p>
                                {mode === "video" && (
                                    <div className="absolute top-4 right-4 text-purple-600">
                                        <CheckCircle2 className="w-6 h-6 fill-purple-50" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* 2. Resume Upload */}
                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-slate-800">2. Upload Resume <span className="text-slate-400 font-normal text-sm ml-2">(Optional but recommended)</span></h2>
                        <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                            <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                                {resume ? (
                                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                                        <div className="p-3 bg-red-50 text-red-500 rounded-lg">
                                            <FileText className="w-6 h-6" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-semibold text-slate-900">{resume.name}</p>
                                            <p className="text-xs text-slate-500">{(resume.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                        <Button variant="ghost" size="icon" onClick={() => setResume(null)} className="text-slate-400 hover:text-red-500">
                                            <X className="w-5 h-5" />
                                        </Button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-blue-500">
                                            <UploadCloud className="w-8 h-8" />
                                        </div>
                                        <h3 className="font-semibold text-slate-900 mb-1">Upload your Resume</h3>
                                        <p className="text-slate-500 text-sm max-w-xs mb-6">
                                            Drag and drop your PDF or DOCX file here, or click to browse.
                                        </p>
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            className="hidden"
                                            accept=".pdf,.docx,.doc"
                                            onChange={handleFileChange}
                                        />
                                        <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                                            Select File
                                        </Button>
                                    </>
                                )}
                            </CardContent>
                        </Card>
                    </section>

                    {/* 3. Configuration */}
                    <section className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-8">

                            {/* Domain Selection */}
                            <div className="space-y-4">
                                <h2 className="text-xl font-bold text-slate-800">3. Select Domains</h2>
                                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                                    <div className="flex flex-wrap gap-2">
                                        {DOMAINS.map(domain => {
                                            const isSelected = selectedDomains.includes(domain)
                                            return (
                                                <Badge
                                                    key={domain}
                                                    variant={isSelected ? "default" : "secondary"}
                                                    className={cn(
                                                        "cursor-pointer px-3 py-1.5 text-sm transition-all select-none",
                                                        isSelected
                                                            ? "bg-slate-900 hover:bg-slate-800"
                                                            : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                                                    )}
                                                    onClick={() => toggleDomain(domain)}
                                                >
                                                    {domain}
                                                </Badge>
                                            )
                                        })}
                                    </div>
                                    {selectedDomains.length === 0 && (
                                        <p className="text-xs text-red-500 mt-3 font-medium flex items-center gap-1">
                                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500" />
                                            Please select at least one domain
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Difficulty Selection */}
                            <div className="space-y-4">
                                <h2 className="text-xl font-bold text-slate-800">4. Difficulty Level</h2>
                                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                                    {DIFFICULTIES.map(level => (
                                        <div
                                            key={level}
                                            onClick={() => setDifficulty(level as Difficulty)}
                                            className={cn(
                                                "flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all",
                                                difficulty === level
                                                    ? "border-blue-500 bg-blue-50/50"
                                                    : "border-slate-100 hover:border-slate-200"
                                            )}
                                        >
                                            <span className={cn(
                                                "font-medium",
                                                difficulty === level ? "text-blue-700" : "text-slate-600"
                                            )}>{level}</span>
                                            <div className={cn(
                                                "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                                                difficulty === level ? "border-blue-500" : "border-slate-300"
                                            )}>
                                                {difficulty === level && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 4. Optional Targeting */}
                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                            5. Targeting
                            <span className="text-xs font-normal text-white bg-slate-400 px-2 py-0.5 rounded-full">Optional</span>
                        </h2>
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                        <Building2 className="w-4 h-4" />
                                        Target Company
                                    </label>
                                    <Input
                                        placeholder="e.g. Google, Amazon, Startup"
                                        value={targetCompany}
                                        onChange={(e) => setTargetCompany(e.target.value)}
                                        className="bg-slate-50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                        <Briefcase className="w-4 h-4" />
                                        Target Role
                                    </label>
                                    <Input
                                        placeholder="e.g. Senior Frontend Engineer"
                                        value={targetRole}
                                        onChange={(e) => setTargetRole(e.target.value)}
                                        className="bg-slate-50"
                                    />
                                </div>
                            </div>
                            <p className="text-xs text-slate-400 mt-4">
                                Providing these details helps the AI tailor contextual questions specific to your goals.
                            </p>
                        </div>
                    </section>

                    {/* Action Button */}
                    <div className="pt-6 pb-20">
                        <Button
                            size="lg"
                            className="w-full h-16 text-lg font-bold rounded-2xl shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-[1.01]"
                            disabled={!isValid || isLoading}
                            onClick={handleStart}
                        >
                            {isLoading ? (
                                "Configuring Session..."
                            ) : (
                                <span className="flex items-center gap-2">
                                    Start Interview Simulation
                                    <ArrowRight className="w-6 h-6" />
                                </span>
                            )}
                        </Button>
                    </div>

                </div>
            </div>
        </div>
    )
}
