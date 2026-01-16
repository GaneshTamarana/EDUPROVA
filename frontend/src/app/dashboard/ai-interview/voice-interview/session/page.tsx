"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Mic, MicOff, PhoneOff, AudioWaveform, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function VoiceInterviewSession() {
    const router = useRouter()
    const [isRecording, setIsRecording] = useState(false)
    const [duration, setDuration] = useState(0)

    // Timer effect
    useEffect(() => {
        const timer = setInterval(() => {
            setDuration(prev => prev + 1)
        }, 1000)
        return () => clearInterval(timer)
    }, [])

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const toggleMic = () => {
        setIsRecording(!isRecording)
        // Logic to toggle actual microphone stream would go here
    }

    const endSession = () => {
        // cleanup logic
        // For now, go back to dashboard
        router.push("/dashboard")
    }

    return (
        <div className="min-h-screen bg-slate-900 text-slate-50 flex flex-col items-center justify-between p-6">

            {/* Header */}
            <div className="w-full max-w-4xl flex justify-between items-center opacity-80">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-sm font-medium tracking-wide">LIVE SESSION</span>
                </div>
                <div className="font-mono text-xl tabular-nums">
                    {formatTime(duration)}
                </div>
            </div>

            {/* Main Visualizer Area */}
            <div className="flex-1 w-full max-w-4xl flex flex-col items-center justify-center gap-12 relative">

                {/* AI Avatar / Visualizer */}
                <div className="relative group">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-b from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_60px_-10px_rgba(59,130,246,0.5)] animate-pulse">
                        <div className="w-40 h-40 rounded-full bg-slate-900 flex items-center justify-center relative z-10">
                            <AudioWaveform className="w-20 h-20 text-blue-500 opacity-80" />
                        </div>
                    </div>
                    {/* Ripple effects */}
                    <div className="absolute inset-0 rounded-full border border-blue-500/30 scale-125 animate-ping duration-[3000ms]" />
                    <div className="absolute inset-0 rounded-full border border-indigo-500/20 scale-150 animate-ping delay-75 duration-[3000ms]" />
                </div>

                {/* Status Text */}
                <div className="text-center space-y-2">
                    <h2 className="text-2xl font-light text-slate-200">AI is listening...</h2>
                    <p className="text-slate-500 text-sm">Speak clearly into your microphone</p>
                </div>

            </div>

            {/* Controls */}
            <div className="w-full max-w-md flex items-center justify-center gap-6 mb-8">

                <Button
                    variant="outline"
                    size="icon"
                    className={cn(
                        "w-16 h-16 rounded-full border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all",
                        !isRecording && "bg-red-500/10 text-red-500 border-red-500/50 hover:bg-red-500/20"
                    )}
                    onClick={toggleMic}
                >
                    {isRecording ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                </Button>

                <Button
                    variant="destructive"
                    className="h-16 rounded-full px-8 text-lg font-medium shadow-lg hover:shadow-red-900/20 transition-all hover:scale-105"
                    onClick={endSession}
                >
                    <PhoneOff className="w-5 h-5 mr-3" />
                    End Interview
                </Button>

            </div>

        </div>
    )
}