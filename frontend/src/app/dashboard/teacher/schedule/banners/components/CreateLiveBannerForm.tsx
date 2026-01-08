import React, { useState, useRef, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Upload, Calendar, Clock, Image as ImageIcon, X } from 'lucide-react'
import { LiveBanner, CreateBannerFormData } from '../types'
import { format } from 'date-fns'

interface CreateLiveBannerFormProps {
    isOpen: boolean
    onClose: () => void
    initialData?: LiveBanner
    onSave: (data: any) => void
}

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

export const CreateLiveBannerForm = ({ isOpen, onClose, initialData, onSave }: CreateLiveBannerFormProps) => {
    const [formData, setFormData] = useState<CreateBannerFormData>(DEFAULT_FORM_DATA)
    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title,
                topic: initialData.topic,
                bannerImage: initialData.bannerImage,
                date: new Date(initialData.date),
                startTime: initialData.startTime,
                endTime: initialData.endTime,
                relatedCourse: initialData.relatedCourse || '',
                targetAudience: initialData.targetAudience,
                isVisible: initialData.isVisible,
                isImportant: initialData.isImportant
            })
        } else {
            setFormData(DEFAULT_FORM_DATA)
        }
    }, [initialData, isOpen])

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
        onSave(formData)
        onClose()
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{initialData ? 'Edit Live Banner' : 'Create Live Banner'}</DialogTitle>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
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
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label>Banner Image</Label>
                            <div
                                className="border-2 border-dashed border-gray-200 rounded-xl h-48 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer relative overflow-hidden group"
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
                                        <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                                        <span className="text-sm">Click to upload banner</span>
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

                        <div className="bg-gray-50 rounded-xl p-4 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label className="text-base">Visible to Students</Label>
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
                                    <Label className="text-base">Mark as Important</Label>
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

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSubmit} disabled={!formData.title || !formData.bannerImage}>
                        {initialData ? 'Save Changes' : 'Create Banner'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
