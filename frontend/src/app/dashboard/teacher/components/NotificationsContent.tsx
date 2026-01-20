import React from 'react'
import { Bell, BookOpen, User, AlertCircle, CheckCircle } from 'lucide-react'


const notifications = [
    {
        id: 1,
        title: "New Student Enrolled",
        message: "Alex Johnson enrolled in 'Advanced React Patterns'",
        time: "2 mins ago",
        type: "enrollment",
        read: false
    },
    {
        id: 2,
        title: "Assignment Submitted",
        message: "Sarah Lee submitted 'Final Project' for UI/UX Design",
        time: "1 hour ago",
        type: "assignment",
        read: false
    },
    {
        id: 3,
        title: "System Update",
        message: "Platform maintenance scheduled for 2:00 AM UTC",
        time: "5 hours ago",
        type: "system",
        read: true
    },
    {
        id: 4,
        title: "Course Completed",
        message: "Mike Brown completed 'Introduction to Node.js'",
        time: "1 day ago",
        type: "completion",
        read: true
    },
    {
        id: 5,
        title: "New Review",
        message: "You received a 5-star review from Emily White",
        time: "2 days ago",
        type: "review",
        read: true
    }
]

export function NotificationsContent() {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">You have {notifications.filter(n => !n.read).length} unread notifications</p>
                <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Mark all as read</button>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {notifications.map((notification) => (
                    <div
                        key={notification.id}
                        className={`flex gap-3 p-3 rounded-xl transition-all ${notification.read ? 'bg-slate-50' : 'bg-indigo-50/50 border border-indigo-100'}`}
                    >
                        <div className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${notification.type === 'enrollment' ? 'bg-blue-100 text-blue-600' :
                            notification.type === 'assignment' ? 'bg-amber-100 text-amber-600' :
                                notification.type === 'system' ? 'bg-slate-200 text-slate-600' :
                                    notification.type === 'completion' ? 'bg-green-100 text-green-600' :
                                        'bg-purple-100 text-purple-600'
                            }`}>
                            {notification.type === 'enrollment' && <User className="h-4 w-4" />}
                            {notification.type === 'assignment' && <BookOpen className="h-4 w-4" />}
                            {notification.type === 'system' && <AlertCircle className="h-4 w-4" />}
                            {notification.type === 'completion' && <CheckCircle className="h-4 w-4" />}
                            {notification.type === 'review' && <Bell className="h-4 w-4" />}
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                                <h4 className={`text-sm font-semibold ${notification.read ? 'text-slate-700' : 'text-slate-900'}`}>
                                    {notification.title}
                                </h4>
                                <span className="text-xs text-slate-400 whitespace-nowrap">{notification.time}</span>
                            </div>
                            <p className="text-sm text-slate-600 leading-snug">
                                {notification.message}
                            </p>
                        </div>

                        {!notification.read && (
                            <div className="mt-2 shrink-0">
                                <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="pt-2 border-t border-slate-100 text-center">
                <button className="text-sm text-slate-600 hover:text-indigo-600 font-medium transition-colors w-full py-2">
                    View All Notifications
                </button>
            </div>
        </div>
    )
}
