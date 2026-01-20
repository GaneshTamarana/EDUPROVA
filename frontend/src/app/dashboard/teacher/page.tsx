import { TeacherStatsSection } from './components/TeacherStatsSection'
import { CompletionChart } from './components/CompletionChart'
import { StudentGrowthChart } from './components/StudentGrowthChart'
import { RunningCoursesList } from './components/RunningCoursesList'
import { StudentDoubtsList } from './components/StudentDoubtsList'
import { Button } from '@/components/ui/button'
import { Calendar } from 'lucide-react'

import { Input } from "@/components/ui/input"
import { Search, Bell, Plus } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { NotificationsContent } from './components/NotificationsContent'

const TeacherDashboardPage = () => {
  return (
    <div className="p-8 space-y-8 bg-[#F8F9FC] min-h-screen font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            Welcome back, Ganesh! <span className="text-3xl">👋</span>
          </h1>
          <p className="text-slate-500 font-medium">It's a great day to manage your classes and students.</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative hidden md:block w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Quick search..."
              className="pl-9 h-11 bg-white border-slate-200 rounded-xl focus-visible:ring-indigo-500"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl border-slate-200 bg-white hover:bg-slate-50 relative shrink-0">
                <Bell className="h-5 w-5 text-slate-600" />
                <span className="absolute top-3 right-3 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[380px] p-4">
              <DropdownMenuLabel className="text-xl font-bold text-slate-900 px-0 pb-2">Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator className="-mx-4 mb-4" />
              <NotificationsContent />
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="h-11 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white shadow-lg shadow-violet-200 transition-all hover:shadow-violet-300 font-medium">
            <Plus className="h-5 w-5 mr-2" />
            Add New Course
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <TeacherStatsSection />

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <StudentGrowthChart />
        </div>
        <div className="col-span-3">
          <CompletionChart />
        </div>
      </div>

      {/* Lists Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <RunningCoursesList />
        </div>
        <div className="col-span-3">
          <StudentDoubtsList />
        </div>
      </div>
    </div>
  )
}

export default TeacherDashboardPage