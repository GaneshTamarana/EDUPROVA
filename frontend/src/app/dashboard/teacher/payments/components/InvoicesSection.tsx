"use client"

import React, { useState } from "react"
import { FileText, Download, Eye, CheckCircle2, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog"

// Mock Data
const MOCK_INVOICES = [
    { id: "INV-2025-001", period: "January 2025", date: "Feb 01, 2025", amount: 62500, status: "generated" },
    { id: "INV-2024-012", period: "December 2024", date: "Jan 01, 2025", amount: 48000, status: "paid" },
    { id: "INV-2024-011", period: "November 2024", date: "Dec 01, 2024", amount: 52000, status: "paid" },
    { id: "INV-2024-010", period: "October 2024", date: "Nov 01, 2024", amount: 45000, status: "paid" },
]

export function InvoicesSection() {
    const [selectedInvoice, setSelectedInvoice] = useState<typeof MOCK_INVOICES[0] | null>(null)

    const handleDownload = (id: string) => {
        // Mock download
        console.log("Downloading invoice:", id)
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header Card */}
            <Card className="bg-slate-50 border-slate-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-600" />
                        Earnings Invoices
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                        Download monthly tax invoices for your records. Invoices are generated on the 1st of every month.
                    </p>
                </div>
            </Card>

            {/* Invoices List */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                <Table>
                    <TableHeader className="bg-slate-50/50">
                        <TableRow>
                            <TableHead>Invoice #</TableHead>
                            <TableHead>Period</TableHead>
                            <TableHead>Date Generated</TableHead>
                            <TableHead className="text-right">Total Amount</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {MOCK_INVOICES.map((invoice, index) => (
                            <motion.tr
                                key={invoice.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className="hover:bg-slate-50/50 transition-colors cursor-default border-b"
                            >
                                <TableCell className="font-medium text-slate-900">{invoice.id}</TableCell>
                                <TableCell className="text-slate-700">{invoice.period}</TableCell>
                                <TableCell className="text-slate-500">{invoice.date}</TableCell>
                                <TableCell className="text-right font-semibold text-slate-900">
                                    ₹{invoice.amount.toLocaleString()}
                                </TableCell>
                                <TableCell className="text-center">
                                    <Badge
                                        variant="outline"
                                        className={invoice.status === 'paid'
                                            ? "bg-green-50 text-green-700 border-green-200"
                                            : "bg-blue-50 text-blue-700 border-blue-200"
                                        }
                                    >
                                        {invoice.status === 'paid' ? 'Paid' : 'Generated'}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 hover:text-blue-600"
                                            onClick={() => setSelectedInvoice(invoice)}
                                        >
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 hover:text-blue-600"
                                            onClick={() => handleDownload(invoice.id)}
                                        >
                                            <Download className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </motion.tr>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Invoice Preview Dialog */}
            <Dialog open={!!selectedInvoice} onOpenChange={(open) => !open && setSelectedInvoice(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Invoice Details</DialogTitle>
                        <DialogDescription>Review earnings breakdown for {selectedInvoice?.period}</DialogDescription>
                    </DialogHeader>

                    {selectedInvoice && (
                        <div className="space-y-6 py-4">
                            {/* Invoice Header */}
                            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                                <div>
                                    <h3 className="font-bold text-lg text-slate-900">EDUPROVA</h3>
                                    <p className="text-xs text-slate-500">Platform Earnings Invoice</p>
                                </div>
                                <div className="text-right">
                                    <h4 className="font-mono font-medium text-slate-900">{selectedInvoice.id}</h4>
                                    <p className="text-xs text-slate-500">{selectedInvoice.date}</p>
                                </div>
                            </div>

                            {/* Bill To */}
                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Billed To</span>
                                    <p className="font-semibold text-slate-800 mt-1">Rahul Sharma</p>
                                    <p className="text-xs text-slate-500">Teacher ID: TCH-8821</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Status</span>
                                    <div className="flex items-center justify-end gap-1.5 mt-1">
                                        {selectedInvoice.status === 'paid' ? (
                                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                                        ) : (
                                            <CheckCircle2 className="w-4 h-4 text-blue-600" />
                                        )}
                                        <span className={`font-medium ${selectedInvoice.status === 'paid' ? 'text-green-700' : 'text-blue-700'} capitalize`}>
                                            {selectedInvoice.status}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Line Items */}
                            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">Course Sales Earnings</span>
                                        <span className="font-medium text-slate-900">₹{selectedInvoice.amount * 0.8}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">Mentorship Sessions</span>
                                        <span className="font-medium text-slate-900">₹{selectedInvoice.amount * 0.2}</span>
                                    </div>
                                    <div className="border-t border-slate-200 my-2 pt-2 flex justify-between text-sm">
                                        <span className="text-slate-500">Subtotal</span>
                                        <span className="text-slate-700">₹{selectedInvoice.amount}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-red-500">
                                        <span>TDS (10%)</span>
                                        <span>-₹{selectedInvoice.amount * 0.1}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-red-500">
                                        <span>Platform Fee (5%)</span>
                                        <span>-₹{selectedInvoice.amount * 0.05}</span>
                                    </div>

                                    <div className="border-t-2 border-slate-200 pt-3 flex justify-between items-center">
                                        <span className="font-bold text-slate-900">Net Payable</span>
                                        <span className="font-bold text-xl text-blue-700">₹{selectedInvoice.amount * 0.85}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setSelectedInvoice(null)}>Close</Button>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            <Download className="w-4 h-4 mr-2" />
                            Download PDF
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
