import { TeacherStatsSection } from './components/TeacherStatsSection'
import { CompletionChart } from './components/CompletionChart'
import { StudentGrowthChart } from './components/StudentGrowthChart'
import { RunningCoursesList } from './components/RunningCoursesList'
import { StudentDoubtsList } from './components/StudentDoubtsList'
import { Button } from '@/components/ui/button'
import { Calendar } from 'lucide-react'

const TeacherDashboardPage = () => {
  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Teacher Dashboard</h1>
          <p className="text-muted-foreground">Overview of your teaching activity</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Last 30 Days</span>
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