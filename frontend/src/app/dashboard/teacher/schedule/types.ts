export type ScheduleType = 'class' | 'mentorship' | 'doubt' | 'personal';

export interface ScheduleItem {
    id: string;
    title: string;
    type: ScheduleType;
    date: Date;
    startTime: string;
    endTime: string;
    course?: string;
    notes?: string;
}
