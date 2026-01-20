"use client"

import { useState, useMemo, useEffect } from "react"
import apiClient from "@/lib/api-client"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Eye, Edit2 } from "lucide-react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface Student {
    id: string
    name: string
    email: string
    status: "Active" | "Inactive"
    enrolledCourses: number
    progress: number
    joinedDate: string
    avatar: string
    location: string
}



export default function StudentsPage() {
    const [students, setStudents] = useState<Student[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Inactive">("All")

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await apiClient.get('/users/list')
                setStudents(response.data)
            } catch (error) {
                console.error("Failed to fetch students:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchStudents()
    }, [])

    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                student.email.toLowerCase().includes(searchQuery.toLowerCase())
            const matchesStatus = statusFilter === "All" || student.status === statusFilter

            return matchesSearch && matchesStatus
        })
    }, [students, searchQuery, statusFilter])

    return (
        <div className="p-6 md:p-8 w-full min-h-screen bg-slate-50/50 space-y-6">

            {/* Main Card Container */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">

                {/* Toolbar */}
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="flex flex-1 items-center gap-4 w-full md:w-auto">
                        {/* Search */}
                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                placeholder="Search students..."
                                className="pl-9 bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500 transition-all rounded-lg"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Status Filter */}
                        <div className="w-[140px]">
                            <Select
                                value={statusFilter}
                                onValueChange={(val: "All" | "Active" | "Inactive") => setStatusFilter(val)}
                            >
                                <SelectTrigger className="bg-white border-slate-200 rounded-lg">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="All">Status: All</SelectItem>
                                    <SelectItem value="Active">Active</SelectItem>
                                    <SelectItem value="Inactive">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Actions */}
                    {/* Actions - Removed Export CSV */}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    {isLoading ? (
                        <div className="p-8 text-center text-slate-500">Loading students...</div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-transparent bg-slate-50/50 border-b border-slate-100">
                                    <TableHead className="w-[300px] pl-6 h-12 text-xs font-semibold text-slate-500 uppercase tracking-wider">Student</TableHead>
                                    <TableHead className="h-12 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</TableHead>
                                    <TableHead className="h-12 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</TableHead>
                                    <TableHead className="h-12 text-xs font-semibold text-slate-500 uppercase tracking-wider">Enrolled Courses</TableHead>
                                    <TableHead className="w-[200px] h-12 text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg. Progress</TableHead>
                                    <TableHead className="h-12 text-xs font-semibold text-slate-500 uppercase tracking-wider">Joined</TableHead>
                                    <TableHead className="h-12 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right pr-6">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredStudents.length > 0 ? (
                                    filteredStudents.map((student) => (
                                        <TableRow key={student.id} className="hover:bg-slate-50/50 border-b border-slate-100 last:border-0">
                                            <TableCell className="pl-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="h-10 w-10 border border-slate-100 bg-slate-100">
                                                        <AvatarImage src={student.avatar} alt={student.name} />
                                                        <AvatarFallback className="bg-slate-200 text-slate-600 font-medium text-sm">
                                                            {student.name.charAt(0)}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-slate-900 text-sm">{student.name}</span>
                                                        <span className="text-xs text-slate-500">{student.email}</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <Badge
                                                    variant="secondary"
                                                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium border-0 ${student.status === 'Active'
                                                        ? 'bg-emerald-50 text-emerald-600'
                                                        : 'bg-slate-100 text-slate-500'
                                                        }`}
                                                >
                                                    {student.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <span className="text-sm font-medium text-slate-700">{student.location}</span>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <span className="text-sm font-medium text-slate-700 ml-4">{student.enrolledCourses}</span>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <div className="flex items-center gap-3 pr-4">
                                                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden w-24">
                                                        <div
                                                            className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                                                            style={{ width: `${student.progress}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-xs font-medium text-slate-600 min-w-[3ch]">{student.progress}%</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <span className="text-sm text-slate-600">{student.joinedDate}</span>
                                            </TableCell>
                                            <TableCell className="py-4 pr-6 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full">
                                                        <Eye className="h-4 w-4" />
                                                    </Button>
                                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full">
                                                        <Edit2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="h-24 text-center">
                                            <div className="flex flex-col items-center justify-center text-slate-500">
                                                <p>No students found</p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    )}
                </div>

                {/* Pagination (Optional/Visual) */}
                <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>Showing {filteredStudents.length} of {students.length} students</span>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="h-8 text-xs" disabled>Previous</Button>
                        <Button variant="outline" size="sm" className="h-8 text-xs" disabled>Next</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}