import React from 'react'
import { Button } from '@/components/ui/button'
import { PlusCircle } from 'lucide-react'

const MyPostsTab = () => {
    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">My Posts</h3>
                    <Button variant="outline" className="gap-2">
                        <PlusCircle className="w-4 h-4" />
                        Create Post
                    </Button>
                </div>

                <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <PlusCircle className="w-8 h-8 text-gray-400" />
                    </div>
                    <h4 className="text-gray-900 font-medium mb-1">No posts yet</h4>
                    <p className="text-gray-500 text-sm mb-4">Share knowledge, updates, or thoughts with your network.</p>
                </div>
            </div>
        </div>
    )
}

export default MyPostsTab
