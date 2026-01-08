"use client"
import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search, Send, Phone, Video, MoreVertical, Paperclip, Smile } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock Data
const RECENT_CHATS = [
  { id: "1", name: "Rahul Sharma", lastMessage: "Sir, I have a doubt in Python loops.", time: "10:30 AM", unread: 2, avatar: "", online: true },
  { id: "2", name: "Ananya Rao", lastMessage: "Assignment submitted!", time: "Yesterday", unread: 0, avatar: "", online: false },
  { id: "3", name: "Karthik Reddy", lastMessage: "Can we reschedule the session?", time: "2 days ago", unread: 0, avatar: "", online: true },
  { id: "5", name: "Vikram Singh", lastMessage: "Thanks for the help!", time: "Last week", unread: 0, avatar: "", online: false },
]

export default function MessagesPage() {
  const searchParams = useSearchParams()
  const urlId = searchParams.get('id')
  const urlName = searchParams.get('name')

  const [selectedChat, setSelectedChat] = useState<any>(null)
  const [messageInput, setMessageInput] = useState("")
  const [chats, setChats] = useState(RECENT_CHATS)

  // Handle URL parameters for direct messaging
  useEffect(() => {
    if (urlId && urlName) {
      const existingChat = chats.find(c => c.id === urlId)
      if (existingChat) {
        setSelectedChat(existingChat)
      } else {
        // If new chat, add temporarily to the list or just set as selected
        const newChat = {
          id: urlId,
          name: urlName,
          lastMessage: "Start a new conversation",
          time: "Now",
          unread: 0,
          avatar: "",
          online: true // Assume online for now or fetch status
        }
        setChats(prev => [newChat, ...prev])
        setSelectedChat(newChat)
      }
    } else if (!selectedChat && chats.length > 0) {
      // Default to first chat if no URL param
      setSelectedChat(chats[0])
    }
  }, [urlId, urlName]) // Run once on mount or when URL changes

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!messageInput.trim()) return

    // In a real app, this would send to backend
    console.log("Sending message to", selectedChat?.name, ":", messageInput)

    // Clear input
    setMessageInput("")
  }

  return (
    <div className="flex h-[calc(100vh-2rem)] bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

      {/* Sidebar - Chat List */}
      <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50/50">
        <div className="p-4 border-b border-slate-200 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search messages..."
              className="pl-9 bg-slate-100 border-transparent hover:bg-white focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.map(chat => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`p-4 flex items-center gap-3 cursor-pointer transition-colors border-b border-slate-100 ${selectedChat?.id === chat.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'hover:bg-white'
                }`}
            >
              <div className="relative">
                <Avatar className="h-10 w-10 border border-slate-200">
                  <AvatarImage src={chat.avatar} />
                  <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs">
                    {chat.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {chat.online && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className={`text-sm font-semibold truncate ${selectedChat?.id === chat.id ? 'text-blue-700' : 'text-slate-900'}`}>
                    {chat.name}
                  </h4>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">{chat.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <div className="min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full px-1">
                  {chat.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      {selectedChat ? (
        <div className="flex-1 flex flex-col bg-white">
          {/* Header */}
          <div className="h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white shrink-0">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 border border-slate-200">
                <AvatarImage src={selectedChat.avatar} />
                <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs">
                  {selectedChat.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-slate-800">{selectedChat.name}</h3>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-blue-600">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-blue-600">
                <Video className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-blue-600">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Chat Content (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
            {/* Mock Messages */}
            <div className="flex justify-center my-4">
              <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">Today</span>
            </div>

            <div className="flex gap-3 max-w-[80%]">
              <Avatar className="h-8 w-8 mt-1 border border-slate-200 shrink-0">
                <AvatarFallback className="bg-slate-200 text-slate-600 text-[10px]">{selectedChat.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm text-sm text-slate-700">
                  Hello! I had a question about the recent module.
                </div>
                <span className="text-[10px] text-slate-400 ml-1 mt-1 block">10:30 AM</span>
              </div>
            </div>

            <div className="flex gap-3 max-w-[80%] ml-auto flex-row-reverse">
              <div className="bg-blue-600 p-3 rounded-2xl rounded-tr-none shadow-md text-sm text-white">
                Hi {selectedChat.name}! Sure, what would you like to know?
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-slate-200 bg-white shrink-0">
            <form onSubmit={handleSendMessage} className="flex items-end gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-100 transition-all">
              <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-blue-600 rounded-lg shrink-0">
                <Paperclip className="w-4 h-4" />
              </Button>
              <Input
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type your message..."
                className="border-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 min-h-[36px] max-h-32 py-2 px-0 resize-none text-slate-700 placeholder:text-slate-400"
              />
              <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-blue-600 rounded-lg shrink-0">
                <Smile className="w-5 h-5" />
              </Button>
              <Button
                type="submit"
                size="icon"
                className={`h-9 w-9 rounded-lg transition-all duration-300 shadow-sm shrink-0 ${messageInput.trim() ? 'bg-blue-600 hover:bg-blue-700 scale-100' : 'bg-slate-200 text-slate-400 hover:bg-slate-300 scale-95'}`}
                disabled={!messageInput.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 text-slate-400">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-slate-300" />
          </div>
          <p>Select a conversation to start messaging</p>
        </div>
      )}
    </div>
  )
}