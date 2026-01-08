"use client"

import React, { useState } from "react"
import {
    Search,
    Filter,
    Download,
    ArrowUpRight,
    Clock,
    AlertCircle,
    CheckCircle2,
    MoreHorizontal
} from "lucide-react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

// Mock Data
const MOCK_PAYOUTS = [
    { id: "PO-2024-001", date: "Jan 05, 2025", amount: 12500, method: "UPI", status: "paid", account: "rahul@oksbi" },
    { id: "PO-2024-002", date: "Jan 02, 2025", amount: 8400, method: "Bank", status: "paid", account: "HDFC •••• 8921" },
    { id: "PO-2023-089", date: "Dec 28, 2024", amount: 15000, method: "Bank", status: "pending", account: "HDFC •••• 8921" },
    { id: "PO-2023-088", date: "Dec 15, 2024", amount: 5600, method: "UPI", status: "paid", account: "rahul@oksbi" },
    { id: "PO-2023-085", date: "Nov 30, 2024", amount: 22000, method: "Bank", status: "failed", account: "HDFC •••• 8921" },
    { id: "PO-2023-082", date: "Nov 15, 2024", amount: 4500, method: "UPI", status: "paid", account: "rahul@oksbi" },
]

export function PayoutHistory() {
    const [search, setSearch] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")

    // Derived Statistics
    const totalPaid = MOCK_PAYOUTS.filter(p => p.status === 'paid').reduce((acc, curr) => acc + curr.amount, 0)
    const pendingAmount = MOCK_PAYOUTS.filter(p => p.status === 'pending').reduce((acc, curr) => acc + curr.amount, 0)
    const lastPayoutDate = MOCK_PAYOUTS.find(p => p.status === 'paid')?.date || "N/A"

    // Filtering Logic
    const filteredPayouts = MOCK_PAYOUTS.filter(payout => {
        const matchesSearch = payout.id.toLowerCase().includes(search.toLowerCase())
        const matchesStatus = statusFilter === "all" || payout.status === statusFilter
        return matchesSearch && matchesStatus
    })

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "paid":
                return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1"><CheckCircle2 className="w-3 h-3" /> Paid</Badge>
            case "pending":
                return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200 gap-1"><Clock className="w-3 h-3" /> Pending</Badge>
            case "failed":
                return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 gap-1"><AlertCircle className="w-3 h-3" /> Failed</Badge>
            default:
                return <Badge variant="outline">{status}</Badge>
        }
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-5 flex flex-col justify-between border-l-4 border-l-green-500 shadow-sm">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Total Payouts Received</p>
                        <h3 className="text-2xl font-bold mt-1">₹{totalPaid.toLocaleString()}</h3>
                    </div>
                </Card>
                <Card className="p-5 flex flex-col justify-between border-l-4 border-l-orange-500 shadow-sm">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Pending Processing</p>
                        <h3 className="text-2xl font-bold mt-1 text-orange-600">₹{pendingAmount.toLocaleString()}</h3>
                    </div>
                </Card>
                <Card className="p-5 flex flex-col justify-between border-l-4 border-l-blue-500 shadow-sm">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Last Payout Date</p>
                        <h3 className="text-2xl font-bold mt-1 text-blue-600">{lastPayoutDate}</h3>
                    </div>
                </Card>
            </div>

            {/* Filters & Actions */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            placeholder="Search by Payout ID..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[140px]">
                            <Filter className="w-4 h-4 mr-2 text-slate-500" />
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="paid">Paid</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Button variant="outline" className="w-full sm:w-auto text-slate-600">
                    <Download className="w-4 h-4 mr-2" />
                    Download Statement
                </Button>
            </div>

            {/* Payouts Table */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                <Table>
                    <TableHeader className="bg-slate-50/50">
                        <TableRow>
                            <TableHead>Payout ID</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Account</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredPayouts.length > 0 ? (
                            filteredPayouts.map((payout, index) => (
                                <motion.tr
                                    key={payout.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    className="hover:bg-slate-50/50 transition-colors cursor-default border-b"
                                >
                                    <TableCell className="font-medium text-slate-900">
                                        {payout.id}
                                    </TableCell>
                                    <TableCell className="text-slate-600">{payout.date}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="text-sm text-slate-700">{payout.method}</span>
                                            <span className="text-xs text-slate-500">{payout.account}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-semibold text-slate-900">
                                        ₹{payout.amount.toLocaleString()}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex justify-center">
                                            {getStatusBadge(payout.status)}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                                        </Button>
                                    </TableCell>
                                </motion.tr>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center text-slate-500">
                                    No payouts found matching your filters.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
