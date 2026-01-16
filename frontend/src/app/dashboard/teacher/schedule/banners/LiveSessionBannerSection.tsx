import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LiveBannerCard } from './components/LiveBannerCard'
import { MOCK_BANNERS } from './mockData'
import { LiveBanner } from './types'
import { toast } from 'sonner'

export const LiveSessionBannerSection = () => {
    const router = useRouter()
    const [banners, setBanners] = useState<LiveBanner[]>(MOCK_BANNERS)

    const handleCreateClick = () => {
        router.push('/dashboard/teacher/schedule/create-banner')
    }

    const handleEditClick = (banner: LiveBanner) => {
        toast.info("Edit functionality would act similarly - moving to page structure.")
        router.push('/dashboard/teacher/schedule/create-banner')
    }

    const handleDeleteClick = (id: string) => {
        setBanners(prev => prev.filter(b => b.id !== id))
        toast.success("Banner deleted successfully")
    }

    const handleToggleVisibility = (id: string) => {
        setBanners(prev => prev.map(b => b.id === id ? { ...b, isVisible: !b.isVisible } : b))
        toast.success("Visibility updated")
    }

    return (
        <div className="space-y-6">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">Live Session Announcements</h2>
                    <p className="text-sm text-gray-500 mt-1">Highlight upcoming live classes and events for your students.</p>
                </div>
                <Button onClick={handleCreateClick} className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Live Banner
                </Button>
            </div>

            {/* Banners Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {banners.map(banner => (
                    <LiveBannerCard
                        key={banner.id}
                        banner={banner}
                        onEdit={handleEditClick}
                        onDelete={handleDeleteClick}
                        onToggleVisibility={handleToggleVisibility}
                    />
                ))}
            </div>
        </div>
    )
}
