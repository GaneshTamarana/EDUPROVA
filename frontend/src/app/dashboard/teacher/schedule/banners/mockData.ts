import { LiveBanner } from "./types";
import { addDays, addHours, startOfToday, setHours, setMinutes } from "date-fns";

const today = startOfToday();

export const MOCK_BANNERS: LiveBanner[] = [
    {
        id: "1",
        title: "Python Masterclass",
        topic: "Advanced Decorators & Generators",
        bannerImage: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
        date: addDays(today, 1),
        startTime: "10:00",
        endTime: "11:30",
        type: "class",
        status: "upcoming",
        instructorName: "Varahanarasimha",
        relatedCourse: "Python Full Stack",
        targetAudience: "course-specific",
        isVisible: true,
        isImportant: true,
        isPinned: true
    },
    {
        id: "2",
        title: "Java Interview Prep",
        topic: "Spring Boot System Design",
        bannerImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
        date: addDays(today, 2),
        startTime: "18:00",
        endTime: "20:00",
        type: "mentorship",
        status: "upcoming",
        instructorName: "Varahanarasimha",
        targetAudience: "all",
        isVisible: true,
        isImportant: false,
        isPinned: false
    },
    {
        id: "3",
        title: "Web Dev Fix-it Hour",
        topic: "Live Doubt Clearing",
        bannerImage: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80",
        date: today,
        startTime: "09:00", // Assuming this is currently live if running in morning, or expired if evening
        endTime: "23:00", // Making it "Live" for demo purposes mostly if viewed today
        type: "doubt",
        status: "live",
        instructorName: "Varahanarasimha",
        relatedCourse: "Full Stack Web Dev",
        targetAudience: "course-specific",
        isVisible: true,
        isImportant: true,
        isPinned: false
    },
    {
        id: "4",
        title: "React State Management",
        topic: "Redux vs Context API",
        bannerImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
        date: addDays(today, -1),
        startTime: "14:00",
        endTime: "15:30",
        type: "class",
        status: "expired",
        instructorName: "Varahanarasimha",
        relatedCourse: "React Specialized",
        targetAudience: "course-specific",
        isVisible: false,
        isImportant: false,
        isPinned: false
    }
];
