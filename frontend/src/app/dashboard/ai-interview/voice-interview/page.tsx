'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Sparkles, Wand2 } from 'lucide-react';

import apiClient from '@/lib/api-client';
import { InterviewerCard } from '../components/InterviewerCard';

type VoiceOption = 'male' | 'female';

export default function VoiceSelectionPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    // Default to 'female'
    const [selectedVoice, setSelectedVoice] = useState<string>('female');

    // Playback state
    const [isPlaying, setIsPlaying] = useState<string | null>(null);
    const audioRef = React.useRef<HTMLAudioElement | null>(null);

    const handlePlaySample = async (voiceId: string, e: React.MouseEvent) => {
        e.stopPropagation();

        if (isPlaying === voiceId) {
            audioRef.current?.pause();
            setIsPlaying(null);
            return;
        }

        if (audioRef.current) {
            audioRef.current.pause();
        }

        setIsPlaying(voiceId);

        try {
            const text = voiceId === 'male'
                ? "Hello! I'm Adam. I'm ready to help you practice technical questions."
                : "Hi there! I'm Rachel. Let's get started with your behavioral interview practice.";

            // Use Backend API
            const response = await apiClient.post('/voice/speak', {
                text,
                voice: voiceId
            }, {
                responseType: 'blob'
            });

            const audioUrl = URL.createObjectURL(response.data);
            const audio = new Audio(audioUrl);
            audioRef.current = audio;

            audio.onended = () => {
                setIsPlaying(null);
                URL.revokeObjectURL(audioUrl);
            };

            audio.onerror = () => {
                setIsPlaying(null);
                URL.revokeObjectURL(audioUrl);
            };

            await audio.play();
        } catch (error) {
            console.error("Failed to play sample:", error);
            setIsPlaying(null);
        }
    };

    const handleStart = () => {
        window.speechSynthesis.cancel();

        const params = new URLSearchParams(searchParams);
        params.set('voice', selectedVoice);
        if (!params.has('mode')) {
            params.set('mode', 'audio');
        }
        router.push(`/dashboard/ai-interview/voice-interview/session?${params.toString()}`);
    };

    return (
        <div className="min-h-screen w-full bg-[#F8FAFC] font-sans text-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-70" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-70" />
                <div className="absolute inset-0 bg-[url('/grid-mesh.svg')] opacity-[0.03]" />
            </div>

            {/* Main Card */}
            <div className="w-full max-w-5xl bg-white/70 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-white/60 p-8 md:p-16 relative z-10 animate-fade-in-up">

                {/* Header Section */}
                <div className="text-center mb-12 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full shadow-sm border border-slate-100 mb-2">
                        <Wand2 className="w-3.5 h-3.5 text-blue-500" />
                        <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">Select Your AI</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                        Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Interviewer</span>
                    </h1>
                    <p className="text-slate-500 text-lg max-w-xl mx-auto font-medium">
                        Select the AI voice personality that best matches your interview style.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-10 max-w-4xl mx-auto mb-16">
                    <InterviewerCard
                        id="female"
                        name="Rachel (Female)"
                        description="Professional, warm, and encouraging. Best for behavioral questions."
                        isSelected={selectedVoice === 'female'}
                        isPlaying={isPlaying === 'female'}
                        onSelect={() => setSelectedVoice('female')}
                        onPlay={(e) => handlePlaySample('female', e)}
                    />
                    <InterviewerCard
                        id="male"
                        name="Adam (Male)"
                        description="Calm, experienced, and direct. Ideal for technical deep-dives."
                        isSelected={selectedVoice === 'male'}
                        isPlaying={isPlaying === 'male'}
                        onSelect={() => setSelectedVoice('male')}
                        onPlay={(e) => handlePlaySample('male', e)}
                    />
                </div>

                {/* Footer / Actions */}
                <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-4 md:gap-8">
                    <Button
                        variant="ghost"
                        size="lg"
                        className="text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full px-8"
                        onClick={() => router.back()}
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                    </Button>
                    <Button
                        size="lg"
                        onClick={handleStart}
                        className="bg-slate-900 hover:bg-slate-800 text-white px-10 py-7 text-lg rounded-full shadow-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 min-w-[240px] group"
                    >
                        <span className="flex items-center gap-2 font-bold">
                            Start Interview <Sparkles className="w-4 h-4 text-yellow-300 group-hover:rotate-12 transition-transform" />
                        </span>
                    </Button>
                </div>

            </div>

            {/* Footer Note */}
            <div className="mt-8 text-center relative z-10 opacity-60">
                <p className="text-xs text-slate-500 font-medium tracking-wide">POWERED BY ELEVENLABS AI</p>
            </div>
        </div>
    );
}
