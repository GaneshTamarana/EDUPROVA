import React from 'react'
import { LiveBanner } from '../types'
import { format } from 'date-fns'
import { Calendar, Clock, Video, Users, AlertCircle, MoreVertical, Edit, Trash2, Eye, EyeOff } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from '@/lib/utils'

interface LiveBannerCardProps {
    banner: LiveBanner
    onEdit: (banner: LiveBanner) => void
    onDelete: (id: string) => void
    onToggleVisibility: (id: string) => void
}

export const LiveBannerCard = ({ banner, onEdit, onDelete, onToggleVisibility }: LiveBannerCardProps) => {
    const statusColors = {
        upcoming: 'bg-blue-100 text-blue-700 border-blue-200',
        live: 'bg-red-100 text-red-700 border-red-200 animate-pulse',
        expired: 'bg-gray-100 text-gray-500 border-gray-200',
        draft: 'bg-amber-100 text-amber-700 border-amber-200'
    }

    const typeIcons = {
        class: Video,
        doubt: AlertCircle,
        mentorship: Users
    }

    const Icon = typeIcons[banner.type] || Video

    return (
        <div className="group relative flex flex-col md:flex-row bg-white rounded-xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all overflow-hidden">
            {/* Banner Image */}
            <div className="w-full md:w-64 h-40 md:h-auto relative shrink-0">
                <img
                    src={banner.bannerImage}
                    alt={banner.title}
                    className={cn(
                        "w-full h-full object-cover",
                        banner.status === 'expired' && "grayscale"
                    )}
                />
                <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className={cn("capitalize shadow-sm", statusColors[banner.status])}>
                        {banner.status === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-red-600 mr-1.5 animate-pulse" />}
                        {banner.status}
                    </Badge>
                </div>
                {banner.isImportant && (
                    <div className="absolute top-3 right-3">
                        <Badge className="bg-amber-500 text-white border-amber-600 shadow-sm">Important</Badge>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex-1 p-5 flex flex-col justify-between relative">
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs uppercase tracking-wider font-semibold text-gray-500">
                                <Icon className="w-3 h-3 mr-1" />
                                {banner.type}
                            </Badge>
                            {!banner.isVisible && (
                                <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-500">
                                    <EyeOff className="w-3 h-3 mr-1" />
                                    Hidden
                                </Badge>
                            )}
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                            {banner.title}
                        </h3>
                        <p className="text-gray-600 font-medium text-sm mt-1 line-clamp-1">
                            {banner.topic}
                        </p>
                    </div>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
                                <MoreVertical className="w-4 h-4 text-gray-500" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onEdit(banner)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Banner
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onToggleVisibility(banner.id)}>
                                {banner.isVisible ? (
                                    <>
                                        <EyeOff className="w-4 h-4 mr-2" />
                                        Hide Event
                                    </>
                                ) : (
                                    <>
                                        <Eye className="w-4 h-4 mr-2" />
                                        Show Event
                                    </>
                                )}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onDelete(banner.id)} className="text-red-600 focus:text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>{format(new Date(banner.date), 'EEE, MMM d, yyyy')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{banner.startTime} - {banner.endTime}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
