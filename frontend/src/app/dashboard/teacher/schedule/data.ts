import { ScheduleItem } from "./types";
import { addDays, setHours, setMinutes, startOfToday } from "date-fns";

const today = startOfToday();

export const MOCK_SCHEDULES: ScheduleItem[] = [
    {
        id: "1",
        title: "Advanced Python Concept",
        type: "class",
        date: today,
        startTime: "10:00",
        endTime: "11:30",
        course: "Python Full Stack",
        notes: "Focus on Decorators and Generators"
    },
    {
        id: "2",
        title: "1-on-1 Mentorship: Rahul",
        type: "mentorship",
        date: today,
        startTime: "14:00",
        endTime: "14:45",
        notes: "Career guidance and code review"
    },
    {
        id: "3",
        title: "Doubt Clearing Session",
        type: "doubt",
        date: addDays(today, 1),
        startTime: "16:00",
        endTime: "17:00",
        course: "Web Development"
    },
    {
        id: "4",
        title: "Personal Appointment",
        type: "personal",
        date: addDays(today, 2),
        startTime: "09:00",
        endTime: "10:30",
        notes: "Doctor's appointment"
    },
    {
        id: "5",
        title: "React Hooks Deep Dive",
        type: "class",
        date: addDays(today, 3),
        startTime: "11:00",
        endTime: "12:30",
        course: "Full Stack Web Dev"
    },
    {
        id: "6",
        title: "Project Review: Group A",
        type: "mentorship",
        date: addDays(today, 3),
        startTime: "15:00",
        endTime: "16:00",
        course: "Data Science"
    },
    {
        id: "7",
        title: "Weekly Planning",
        type: "personal",
        date: addDays(today, -2),
        startTime: "09:00",
        endTime: "10:00"
    }
];
