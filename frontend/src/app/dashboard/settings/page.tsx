"use client"

import React, { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useLenis } from "lenis/react"
import { useRouter } from "next/navigation"
import {
  User,
  Shield,
  Bell,
  MessageSquare,
  BookOpen,
  CreditCard,
  Lock,
  Briefcase,
  Moon,
  Download,
  ChevronRight,
  Sparkles,
  Loader2,
  GraduationCap,
  Eye,
  Calendar,
  Code2,
  FileText
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

// Student Components
import { ProfileSection } from "./components/ProfileSection"
import { NotificationsSection } from "./components/NotificationsSection"
import { ChatCommunitySection } from "./components/ChatCommunitySection"
import { LearningSection } from "./components/LearningSection"
import { BillingSection } from "./components/BillingSection"
import { PrivacySection } from "./components/PrivacySection"
import { CareerSection } from "./components/CareerSection"
import { AppearanceSection } from "./components/AppearanceSection"
import { DataControlSection } from "./components/DataControlSection"

// Teacher Components (Strict Order)
import { MentorIdentitySection } from "./components/MentorIdentitySection"
import { ProfessionalSummarySection } from "./components/ProfessionalSummarySection"
import { ExpertiseSection } from "./components/ExpertiseSection"
import { CoursesAuthoritySection } from "./components/CoursesAuthoritySection"
import { MentorshipConfigSection } from "./components/MentorshipConfigSection"
import { AvailabilitySection } from "./components/AvailabilitySection"
import { ProfessionalBackgroundSection } from "./components/ProfessionalBackgroundSection"
import { VisibilityControlsSection } from "./components/VisibilityControlsSection"
import { TeacherNotificationSection } from "./components/TeacherNotificationSection"
import { TeacherSecuritySection } from "./components/TeacherSecuritySection"

export default function SettingsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("identity") // Default for teacher

  const lenis = useLenis();

  // Debugging Session
  console.log("Settings Page Session:", session)
  console.log("User Role:", session?.user?.role)

  // Determine if teacher (Case Insensitive)
  const role = session?.user?.role?.toString().toLowerCase()
  const isTeacher = role === "teacher" || role === "mentor"

  console.log("isTeacher Check:", isTeacher)

  // Handle Authentication & Role Redirection
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  // Set initial active tab based on role once session loads
  useEffect(() => {
    if (status === "authenticated") {
      if (isTeacher) {
        setActiveTab("identity");
      } else {
        setActiveTab("account");
      }
    }
  }, [status, isTeacher])


  const scrollToSection = (id: string) => {
    setActiveTab(id)
    if (lenis) {
      lenis.scrollTo(`#${id}`, {
        offset: -40,
        immediate: false,
        duration: 1.5,
      });
    } else {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }

  const handleSaveSettings = () => {
    toast.success("Mentor settings saved successfully!")
  }

  // Track visible sections to determine active tab based on top-most visible
  const visibleSections = React.useRef<Set<string>>(new Set());

  useEffect(() => {
    const studentSections = [
      "account", "notifications", "chat",
      "learning", "billing", "privacy", "career",
      "appearance", "data"
    ];

    const teacherSections = [
      "identity",
      "professional-summary",
      "expertise",
      "courses-authority",
      "mentorship-config",
      "availability",
      "background",
      "visibility",
      "notifications", // Note: This might overlap with student ID 'notifications' if handled generically, but context is separate
      "security"
    ];

    const sections = isTeacher ? teacherSections : studentSections;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.current.add(entry.target.id);
          } else {
            visibleSections.current.delete(entry.target.id);
          }
        });

        // Find the first section in our ordered list that is currently visible
        const firstVisible = sections.find(id => visibleSections.current.has(id));

        if (firstVisible) {
          setActiveTab(firstVisible);
        }
      },
      {
        rootMargin: "-10% 0px -40% 0px", // Widen the detection window
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
      visibleSections.current.clear();
    };
  }, [isTeacher]); // Re-run when role changes

  const studentSidebarItems = [
    { id: "account", label: "Account Settings", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "chat", label: "Chat & Community", icon: MessageSquare },
    { id: "learning", label: "Learning Settings", icon: BookOpen },
    { id: "billing", label: "Billing & Payments", icon: CreditCard },
    { id: "privacy", label: "Privacy", icon: Lock },
    { id: "career", label: "Career & Jobs", icon: Briefcase },
    { id: "appearance", label: "Appearance & Media", icon: Moon },
    { id: "data", label: "Data & Control", icon: Download },
  ]

  const teacherSidebarItems = [
    { id: "identity", label: "Mentor Identity", icon: User },
    { id: "professional-summary", label: "Professional Bio", icon: FileText },
    { id: "expertise", label: "Expertise & Scope", icon: Code2 },
    { id: "courses-authority", label: "Courses & Authority", icon: GraduationCap },
    { id: "mentorship-config", label: "Mentorship Config", icon: Sparkles },
    { id: "availability", label: "Availability", icon: Calendar },
    { id: "background", label: "Professional Background", icon: Briefcase },
    { id: "visibility", label: "Visibility & Controls", icon: Eye },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ]

  const sidebarItems = isTeacher ? teacherSidebarItems : studentSidebarItems;

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  // Double check to ensure we don't render content for unauthenticated while redirecting
  if (status === "unauthenticated") {
    return null
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-12 font-sans w-full">
      <div className="flex flex-col lg:flex-row min-h-screen w-full relative">

        {/* Sidebar */}
        <aside className="w-full lg:w-[320px] shrink-0 bg-transparent lg:sticky lg:top-0 h-screen p-6 lg:pl-12 overflow-y-auto">
          <div className="mb-10">
            <h1 className="text-[24px] font-bold text-slate-900">Settings</h1>
            <p className="text-[13px] text-slate-500 mt-0.5">
              {isTeacher ? "Configure your public mentor profile & settings" : "Manage your account preferences"}
            </p>
          </div>

          <div className="space-y-1 pb-20">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-[14px] font-medium transition-all duration-200 group ${activeTab === item.id
                  ? "bg-[#2563EB] text-white shadow-md shadow-blue-100"
                  : "text-black hover:bg-blue-100 hover:text-black"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={`w-4 h-4 ${activeTab === item.id ? "text-white" : "text-slate-400 group-hover:text-blue-600"}`} />
                  <span>{item.label}</span>
                </div>
                {activeTab === item.id && <ChevronRight className="w-4 h-4 text-white" />}
              </button>
            ))}
          </div>
        </aside>

        {/* Content Area Container */}
        <div className="flex-1 p-8 lg:p-12 w-full relative">
          {/* Content Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 lg:p-10 min-h-full w-full mb-20">
            <div className="space-y-20 w-full text-left">
              {isTeacher ? (
                <>
                  <MentorIdentitySection />
                  <ProfessionalSummarySection />
                  <ExpertiseSection />
                  <CoursesAuthoritySection />
                  <MentorshipConfigSection />
                  <AvailabilitySection />
                  <ProfessionalBackgroundSection />
                  <VisibilityControlsSection />
                  {/* Keeping generic notification/security for now as requested by user not to violate hard rules, but these persist from old setup which is fine as they are general */}
                  <TeacherNotificationSection />
                  <TeacherSecuritySection />
                </>
              ) : (
                <>
                  <ProfileSection />
                  <NotificationsSection />
                  <ChatCommunitySection />
                  <LearningSection />
                  <BillingSection />
                  <PrivacySection />
                  <CareerSection />
                  <AppearanceSection />
                  <DataControlSection />
                </>
              )}
            </div>
          </div>

          {/* Sticky Save Button for Teachers */}
          {isTeacher && (
            <div className="sticky bottom-6 left-0 right-0 flex justify-end px-12 z-10 pointer-events-none">
              <div className="pointer-events-auto shadow-xl">
                <Button onClick={handleSaveSettings} size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full px-8 shadow-lg shadow-blue-200">
                  Save Mentor Settings
                </Button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
