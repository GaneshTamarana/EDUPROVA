"use client"

import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Image as ImageIcon, ArrowLeft } from 'lucide-react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { CreateBannerFormData } from '../banners/types'

const DEFAULT_FORM_DATA: CreateBannerFormData = {
    title: '',
    topic: '',
    bannerImage: '',
    date: new Date(),
    startTime: '10:00',
    endTime: '11:00',
    relatedCourse: '',
    targetAudience: 'all',
    isVisible: true,
    isImportant: false
}

export default function CreateBannerPage() {
    const router = useRouter()
    const [formData, setFormData] = useState<CreateBannerFormData>(DEFAULT_FORM_DATA)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0]
            const reader = new FileReader()
            reader.onload = (event) => {
                if (event.target?.result) {
                    setFormData(prev => ({ ...prev, bannerImage: event.target?.result as string }))
                }
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = () => {
        // Here you would typically make an API call to save the data
        console.log('Saving banner data:', formData)

        // Mock success
        toast.success("Live banner created successfully")
        router.push('/dashboard/teacher/schedule')
    }

    return (
        <div className="p-6 md:p-8 space-y-8 animate-in fade-in duration-500 w-full">
            {/* Header */}
            <div>
                <Button
                    variant="ghost"
                    className="pl-0 gap-2 text-slate-500 hover:text-slate-900 mb-4"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Schedule
                </Button>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Create Live Banner</h1>
                <p className="text-slate-500">Announce a new live session or event to your students.</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Left Column - Details */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label>Banner Title</Label>
                            <Input
                                placeholder="e.g. Live Java Doubt Clearing"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Session Topic / Agenda</Label>
                            <Textarea
                                placeholder="What will be covered?"
                                value={formData.topic}
                                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                                className="min-h-[120px]"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Date</Label>
                                <Input
                                    type="date"
                                    value={formData.date ? format(formData.date, 'yyyy-MM-dd') : ''}
                                    onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value) })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Start Time</Label>
                                <Input
                                    type="time"
                                    value={formData.startTime}
                                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Related Course (Optional)</Label>
                            <Select
                                value={formData.relatedCourse}
                                onValueChange={(val) => setFormData({ ...formData, relatedCourse: val })}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select course..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="python">Python Full Stack</SelectItem>
                                    <SelectItem value="react">React Specialized</SelectItem>
                                    <SelectItem value="java">Java Backend</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Right Column - Media & Settings */}
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <Label>Banner Image</Label>
                            <div
                                className="border-2 border-dashed border-gray-200 rounded-xl h-56 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer relative overflow-hidden group bg-gray-50/30"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                {formData.bannerImage ? (
                                    <>
                                        <img
                                            src={formData.bannerImage}
                                            alt="Preview"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                            <span className="text-white font-medium">Change Image</span>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3 group-hover:bg-white group-hover:shadow-sm transition-all">
                                            <ImageIcon className="w-6 h-6 text-gray-400" />
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">Click to upload banner</span>
                                        <span className="text-xs text-gray-400 mt-1">Recommended 16:9 ratio</span>
                                    </>
                                )}
                            </div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                        </div>

                        <div className="bg-gray-50 rounded-xl p-6 space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label className="text-base font-semibold">Visible to Students</Label>
                                    <p className="text-xs text-gray-500">Publish immediately after saving</p>
                                </div>
                                <Switch
                                    checked={formData.isVisible}
                                    onCheckedChange={(checked) => setFormData({ ...formData, isVisible: checked })}
                                />
                            </div>
                            <hr className="border-gray-200" />
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label className="text-base font-semibold">Mark as Important</Label>
                                    <p className="text-xs text-gray-500">Highlight with a special badge</p>
                                </div>
                                <Switch
                                    checked={formData.isImportant}
                                    onCheckedChange={(checked) => setFormData({ ...formData, isImportant: checked })}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end gap-4">
                    <Button variant="outline" onClick={() => router.back()} className="w-32">Cancel</Button>
                    <Button
                        onClick={handleSubmit}
                        disabled={!formData.title || !formData.bannerImage}
                        className="w-32 bg-blue-600 hover:bg-blue-700"
                    >
                        Create Banner
                    </Button>
                </div>
            </div>
        </div>
    )
}
