export type BannerType = 'class' | 'doubt' | 'mentorship';
export type BannerStatus = 'upcoming' | 'live' | 'expired' | 'draft';

export interface LiveBanner {
    id: string;
    title: string;
    topic: string;
    bannerImage: string; // URL or base64
    date: Date;
    startTime: string; // HH:mm
    endTime: string;   // HH:mm
    type: BannerType;
    status: BannerStatus;

    // Metadata
    instructorName: string;
    relatedCourse?: string;
    targetAudience: 'all' | 'course-specific';

    // Visibility
    isVisible: boolean;
    isImportant: boolean;
    isPinned: boolean;
}

export interface CreateBannerFormData {
    title: string;
    topic: string;
    bannerImage: string;
    date: Date;
    startTime: string;
    endTime: string;
    relatedCourse: string;
    targetAudience: 'all' | 'course-specific';
    isVisible: boolean;
    isImportant: boolean;
}
