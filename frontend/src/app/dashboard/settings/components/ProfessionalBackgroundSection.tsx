"use client"

import React, { useState, useEffect } from "react"
import { Briefcase, Building2, Award, Pencil, Check, X, Trash2, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import apiClient from "@/lib/api-client"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

interface Certification {
    id: string
    title: string
    issuer: string
    year: string
}

export function ProfessionalBackgroundSection() {
    const [isEditing, setIsEditing] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const [formData, setFormData] = useState({
        designation: "Senior Tech Lead",
        experience: "10+",
        companies: "Google, Amazon, Flipkart"
    })
    const [certifications, setCertifications] = useState<Certification[]>([])

    // Add Certification State
    const [isAddCertOpen, setIsAddCertOpen] = useState(false)
    const [newCert, setNewCert] = useState({ title: "", issuer: "", year: "" })

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await apiClient.get('/users/profile')
                const user = response.data

                setFormData({
                    designation: user.currentDesignation || "",
                    experience: user.yearsOfExperience || "",
                    companies: user.companiesWorkedAt || ""
                })
                if (user.certifications && Array.isArray(user.certifications)) {
                    setCertifications(user.certifications)
                }

            } catch (error) {
                console.error("Failed to fetch professional background:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchProfile()
    }, [])

    const handleSave = async () => {
        try {
            const formDataToSend = new FormData();
            formDataToSend.append('currentDesignation', formData.designation);
            formDataToSend.append('yearsOfExperience', formData.experience);
            formDataToSend.append('companiesWorkedAt', formData.companies);
            formDataToSend.append('certifications', JSON.stringify(certifications));

            await apiClient.patch('/users/profile', formDataToSend, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            toast.success("Professional background saved successfully")
            setIsEditing(false)
        } catch (error) {
            console.error("Failed to save professional background:", error)
            toast.error("Failed to save changes")
        }
    }

    const handleCancel = () => {
        setIsEditing(false)
        // Ideally revert logic
    }

    const handleAddCert = () => {
        if (!newCert.title || !newCert.issuer || !newCert.year) {
            toast.error("Please fill in all certification fields")
            return
        }
        const cert: Certification = {
            id: Math.random().toString(36).substr(2, 9),
            ...newCert
        }
        setCertifications([...certifications, cert])
        setNewCert({ title: "", issuer: "", year: "" })
        setIsAddCertOpen(false)
        toast.success("Certification added")
    }

    const handleRemoveCert = (id: string) => {
        setCertifications(certifications.filter(c => c.id !== id))
        toast.success("Certification removed")
    }

    return (
        <section id="background" className="scroll-mt-20">
            {isLoading ? (
                <div className="p-4">Loading background...</div>
            ) : (
                <>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 rounded-lg">
                                <Briefcase className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Professional Background</h2>
                                <p className="text-sm text-slate-500">Your career history and certifications.</p>
                            </div>
                        </div>

                        {!isEditing ? (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsEditing(true)}
                                className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                            >
                                <Pencil className="w-4 h-4 mr-2" />
                                Edit
                            </Button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleCancel}
                                    className="text-slate-500 hover:text-slate-700"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Cancel
                                </Button>
                                <Button
                                    size="sm"
                                    onClick={handleSave}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white"
                                >
                                    <Check className="w-4 h-4 mr-2" />
                                    Save
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className={cn("space-y-8 transition-all duration-200", isEditing ? "opacity-100" : "opacity-90")}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-900">Current Designation</label>
                                <Input
                                    disabled={!isEditing}
                                    value={formData.designation}
                                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                                    className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-900 border-transparent shadow-none px-0")}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-900">Years of Experience</label>
                                <Input
                                    disabled={!isEditing}
                                    value={formData.experience}
                                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                    className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-900 border-transparent shadow-none px-0")}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-slate-500" />
                                Companies Worked At (Optional)
                            </label>
                            <Input
                                disabled={!isEditing}
                                value={formData.companies}
                                onChange={(e) => setFormData({ ...formData, companies: e.target.value })}
                                placeholder="e.g. Google, Microsoft, StartupX"
                                className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-900 border-transparent shadow-none px-0")}
                            />
                        </div>

                        <div className="space-y-4">
                            <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                <Award className="w-4 h-4 text-slate-500" />
                                Certifications
                            </label>
                            <div className="space-y-3">
                                {certifications.map((cert) => (
                                    <div key={cert.id} className="flex items-center justify-between p-3 bg-slate-50 border rounded-lg group">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-white rounded shadow-sm border text-xs font-bold text-slate-700 min-w-[3rem] text-center">
                                                {cert.issuer}
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-medium text-slate-900">{cert.title}</h4>
                                                <p className="text-xs text-slate-500">Issued {cert.year}</p>
                                            </div>
                                        </div>
                                        {isEditing && (
                                            <button
                                                onClick={() => handleRemoveCert(cert.id)}
                                                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                                                title="Remove Certification"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                ))}
                                {certifications.length === 0 && (
                                    <p className="text-sm text-slate-400 italic">No certifications added yet.</p>
                                )}
                            </div>

                            {isEditing && (
                                <Dialog open={isAddCertOpen} onOpenChange={setIsAddCertOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" size="sm" className="text-blue-600 gap-2 border-dashed border-blue-200">
                                            <Plus className="w-4 h-4" /> Add New Certification
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[425px]">
                                        <DialogHeader>
                                            <DialogTitle>Add Certification</DialogTitle>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4">
                                            <div className="grid gap-2">
                                                <Label htmlFor="title">Certification Title</Label>
                                                <Input
                                                    id="title"
                                                    value={newCert.title}
                                                    onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
                                                    placeholder="e.g. AWS Solutions Architect"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="grid gap-2">
                                                    <Label htmlFor="issuer">Issuer</Label>
                                                    <Input
                                                        id="issuer"
                                                        value={newCert.issuer}
                                                        onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                                                        placeholder="e.g. AWS"
                                                    />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label htmlFor="year">Year</Label>
                                                    <Input
                                                        id="year"
                                                        value={newCert.year}
                                                        onChange={(e) => setNewCert({ ...newCert, year: e.target.value })}
                                                        placeholder="e.g. 2023"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <DialogFooter>
                                            <Button onClick={handleAddCert}>Add Certification</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            )}
                        </div>
                    </div>
                </>
            )}
        </section>
    )
}
