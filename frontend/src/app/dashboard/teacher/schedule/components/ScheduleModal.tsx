"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label" // Assuming Label component exists, if not I'll use native label or standard text
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ScheduleItem, ScheduleType } from "../types"
import { format } from "date-fns"

interface ScheduleModalProps {
    isOpen: boolean
    onClose: () => void
    onSave: (schedule: Omit<ScheduleItem, "id"> | ScheduleItem) => void
    onDelete?: (id: string) => void
    initialDate?: Date
    initialData?: ScheduleItem
}

export function ScheduleModal({
    isOpen,
    onClose,
    onSave,
    onDelete,
    initialDate,
    initialData
}: ScheduleModalProps) {
    const [title, setTitle] = useState("")
    const [type, setType] = useState<ScheduleType>("class")
    const [date, setDate] = useState("")
    const [startTime, setStartTime] = useState("")
    const [endTime, setEndTime] = useState("")
    const [course, setCourse] = useState("")
    const [notes, setNotes] = useState("")

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setTitle(initialData.title)
                setType(initialData.type)
                setDate(format(initialData.date, "yyyy-MM-dd"))
                setStartTime(initialData.startTime)
                setEndTime(initialData.endTime)
                setCourse(initialData.course || "")
                setNotes(initialData.notes || "")
            } else {
                // Reset for new entry
                setTitle("")
                setType("class")
                setDate(initialDate ? format(initialDate, "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd"))
                setStartTime("09:00")
                setEndTime("10:00")
                setCourse("")
                setNotes("")
            }
        }
    }, [isOpen, initialData, initialDate])

    const handleSubmit = () => {
        const scheduleData = {
            ...(initialData?.id ? { id: initialData.id } : {}),
            title,
            type,
            date: new Date(date),
            startTime,
            endTime,
            course: course || undefined,
            notes: notes || undefined
        }
        onSave(scheduleData as any)
        onClose()
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{initialData ? "Edit Schedule" : "Add Schedule"}</DialogTitle>
                    <DialogDescription>
                        {initialData ? "Update the details of your schedule." : "Create a new schedule entry."}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <label htmlFor="title" className="text-sm font-medium">Title</label>
                        <Input
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Python Masterclass"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <label className="text-sm font-medium">Type</label>
                            <Select value={type} onValueChange={(val: ScheduleType) => setType(val)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="class">Live Class</SelectItem>
                                    <SelectItem value="mentorship">Mentorship</SelectItem>
                                    <SelectItem value="doubt">Doubt Clearing</SelectItem>
                                    <SelectItem value="personal">Personal / Blocked</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="date" className="text-sm font-medium">Date</label>
                            <Input
                                id="date"
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <label htmlFor="start" className="text-sm font-medium">Start Time</label>
                            <Input
                                id="start"
                                type="time"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="end" className="text-sm font-medium">End Time</label>
                            <Input
                                id="end"
                                type="time"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                            />
                        </div>
                    </div>

                    {type !== "personal" && (
                        <div className="grid gap-2">
                            <label htmlFor="course" className="text-sm font-medium">Related Course (Optional)</label>
                            <Input
                                id="course"
                                value={course}
                                onChange={(e) => setCourse(e.target.value)}
                                placeholder="e.g. Python Full Stack"
                            />
                        </div>
                    )}

                    <div className="grid gap-2">
                        <label htmlFor="notes" className="text-sm font-medium">Notes (Optional)</label>
                        <Textarea
                            id="notes"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Add any details..."
                        />
                    </div>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                    {initialData && onDelete && (
                        <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50 mr-auto" onClick={() => { onDelete(initialData.id); onClose(); }}>
                            Delete
                        </Button>
                    )}
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSubmit}>Save Schedule</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
