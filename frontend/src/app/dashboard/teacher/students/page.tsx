"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter, BookOpen, LayoutGrid, List, MessageSquare, MoreVertical } from "lucide-react"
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
import { Progress } from "@/components/ui/progress"
import { StudentCard, Student } from "./components/StudentCard"

// --- Mock Data ---

const MOCK_STUDENTS: Student[] = [
    { id: "1", name: "Rahul Sharma", email: "rahul.s@example.com", course: "Python Full Stack", progress: 82, status: "In Progress", avatar: "", isOnline: true },
    { id: "2", name: "Ananya Rao", email: "ananya.r@example.com", course: "Java Full Stack", progress: 65, status: "In Progress", avatar: "", isOnline: false },
    { id: "3", name: "Karthik Reddy", email: "karthik.r@example.com", course: "Web Development", progress: 91, status: "In Progress", avatar: "", isOnline: true },
    { id: "4", name: "Sneha Patel", email: "sneha.p@example.com", course: "Python Full Stack", progress: 48, status: "In Progress", avatar: "", isOnline: true },
    { id: "5", name: "Vikram Singh", email: "vikram.s@example.com", course: "Data Science", progress: 100, status: "Completed", avatar: "", isOnline: false },
    { id: "6", name: "Priya Menon", email: "priya.m@example.com", course: "UI/UX Design", progress: 12, status: "In Progress", avatar: "", isOnline: true },
    { id: "7", name: "Arjun Das", email: "arjun.d@example.com", course: "Java Full Stack", progress: 0, status: "Not Started", avatar: "", isOnline: false },
    { id: "8", name: "Meera Nair", email: "meera.n@example.com", course: "Web Development", progress: 76, status: "In Progress", avatar: "", isOnline: true },
    { id: "9", name: "Rohan Gupta", email: "rohan.g@example.com", course: "Python Full Stack", progress: 100, status: "Completed", avatar: "", isOnline: false },
    { id: "10", name: "Sanya Kapoor", email: "sanya.k@example.com", course: "Data Science", progress: 34, status: "In Progress", avatar: "", isOnline: true },
    { id: "11", name: "Amit Verma", email: "amit.v@example.com", course: "Java Full Stack", progress: 88, status: "In Progress", avatar: "", isOnline: false },
    { id: "12", name: "Nisha Malik", email: "nisha.m@example.com", course: "UI/UX Design", progress: 55, status: "In Progress", avatar: "", isOnline: true },
    { id: "13", name: "Kabir Khan", email: "kabir.k@example.com", course: "Web Development", progress: 5, status: "Not Started", avatar: "", isOnline: false },
    { id: "14", name: "Ishita Roy", email: "ishita.r@example.com", course: "Python Full Stack", progress: 95, status: "In Progress", avatar: "", isOnline: true },
    { id: "15", name: "Dev Patel", email: "dev.p@example.com", course: "Java Full Stack", progress: 100, status: "Completed", avatar: "", isOnline: false },
]

export default function StudentsPage() {
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedCourse, setSelectedCourse] = useState("all")
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

    // Extract unique courses for filter
    const uniqueCourses = useMemo(() => {
        const courses = new Set(MOCK_STUDENTS.map(s => s.course))
        return Array.from(courses).sort()
    }, [])

    // Filter Logic
    const filteredStudents = useMemo(() => {
        return MOCK_STUDENTS.filter(student => {
            const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                student.email.toLowerCase().includes(searchQuery.toLowerCase())
            const matchesCourse = selectedCourse === "all" || student.course === selectedCourse

            return matchesSearch && matchesCourse
        })
    }, [searchQuery, selectedCourse])

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Completed": return "text-green-600 bg-green-50 hover:bg-green-100 border-green-200"
            case "In Progress": return "text-blue-600 bg-blue-50 hover:bg-blue-100 border-blue-200"
            default: return "text-slate-500 bg-slate-100 hover:bg-slate-200 border-slate-200"
        }
    }

    return (
        <div className="p-6 md:p-8 space-y-8 animate-in fade-in duration-500 w-full min-h-screen bg-slate-50/50">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">My Students</h1>
                    <p className="text-slate-500">View and manage students enrolled in your courses.</p>
                </div>

                <div className="flex items-center gap-3">
                    {/* View Toggle */}
                    <div className="flex items-center bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
                        <Button
                            variant={viewMode === "grid" ? "secondary" : "ghost"}
                            size="sm"
                            className={`h-8 w-8 p-0 ${viewMode === "grid" ? "bg-slate-100 text-slate-900 shadow-sm" : "text-slate-500"}`}
                            onClick={() => setViewMode("grid")}
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </Button>
                        <Button
                            variant={viewMode === "list" ? "secondary" : "ghost"}
                            size="sm"
                            className={`h-8 w-8 p-0 ${viewMode === "list" ? "bg-slate-100 text-slate-900 shadow-sm" : "text-slate-500"}`}
                            onClick={() => setViewMode("list")}
                        >
                            <List className="w-4 h-4" />
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-2 text-sm text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
                        <BookOpen className="w-4 h-4" />
                        <span className="font-semibold text-slate-900">{filteredStudents.length}</span> students found
                    </div>
                </div>
            </div>

            {/* Filters Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm sticky top-0 z-20">

                {/* Search */}
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search by name or email..."
                        className="pl-9 bg-slate-50 border-transparent hover:bg-slate-100 focus:bg-white transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Course Filter */}
                <div className="w-full md:w-64">
                    <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                        <SelectTrigger className="bg-slate-50 border-transparent hover:bg-slate-100 focus:bg-white w-full">
                            <SelectValue placeholder="Filter by Course" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Courses</SelectItem>
                            {uniqueCourses.map(course => (
                                <SelectItem key={course} value={course}>{course}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Reset (Optional) */}
                {(searchQuery || selectedCourse !== "all") && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="ml-auto text-slate-500 hover:text-red-500"
                        onClick={() => { setSearchQuery(""); setSelectedCourse("all") }}
                    >
                        Reset Filters
                    </Button>
                )}
            </div>

            {/* Content Area */}
            {filteredStudents.length > 0 ? (
                <>
                    {viewMode === "grid" ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                            {filteredStudents.map(student => (
                                <StudentCard key={student.id} student={student} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white border text-card-foreground shadow-sm rounded-xl overflow-hidden border-slate-100">
                            <Table>
                                <TableHeader className="bg-white border-b border-slate-100">
                                    <TableRow className="hover:bg-transparent">
                                        <TableHead className="w-[350px] text-[11px] font-bold text-slate-400 uppercase tracking-wider pl-8 h-14">Student Identity</TableHead>
                                        <TableHead className="text-[11px] font-bold text-slate-400 uppercase tracking-wider h-14">Enrollment</TableHead>
                                        <TableHead className="w-[300px] text-[11px] font-bold text-slate-400 uppercase tracking-wider h-14">Completion</TableHead>
                                        <TableHead className="text-[11px] font-bold text-slate-400 uppercase tracking-wider h-14">Status</TableHead>
                                        <TableHead className="text-right text-[11px] font-bold text-slate-400 uppercase tracking-wider pr-8 h-14">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredStudents.map((student) => (
                                        <TableRow key={student.id} className="hover:bg-slate-50 border-b border-slate-50 last:border-0 h-24">
                                            <TableCell className="pl-8">
                                                <div className="flex items-center gap-4">
                                                    <Avatar className="h-12 w-12 rounded-2xl border border-slate-100">
                                                        <AvatarImage src={student.avatar} alt={student.name} className="object-cover" />
                                                        <AvatarFallback className="rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 font-bold">
                                                            {student.name.charAt(0)}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className="flex flex-col gap-0.5">
                                                        <span className="font-bold text-slate-900 text-[15px]">{student.name}</span>
                                                        <span className="text-xs text-slate-400">{student.email}</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <span className="font-bold text-slate-700 text-sm">{student.course}</span>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-4 pr-8">
                                                    <div className="flex-1 h-1.5 bg-slate-50 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-gradient-to-r from-blue-500 to-fuchsia-500 rounded-full"
                                                            style={{ width: `${student.progress}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-700 w-8">{student.progress}%</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant="secondary"
                                                    className={`h-7 px-3 text-[10px] font-bold tracking-wide uppercase border-0 ${student.status === 'Completed'
                                                        ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                                                        : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                                                        }`}
                                                >
                                                    {student.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right pr-8">
                                                <div className="flex items-center justify-end gap-3">
                                                    <Button size="icon" variant="ghost" className="h-9 w-9 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-xl">
                                                        <MessageSquare className="h-5 w-5" />
                                                    </Button>
                                                    <Button size="icon" variant="ghost" className="h-9 w-9 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-xl">
                                                        <MoreVertical className="h-5 w-5" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </>
            ) : (
                <div className="text-center py-20">
                    <h3 className="text-lg font-medium text-slate-900">No students found</h3>
                    <p className="text-slate-500 mt-1">Try adjusting your filters.</p>
                </div>
            )}
        </div>
    )
}