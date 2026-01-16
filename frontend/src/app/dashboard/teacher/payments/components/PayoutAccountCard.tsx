"use client"

import React from "react"
import { Building2, Smartphone, CheckCircle2, AlertCircle, Clock, Trash2, Star, MoreVertical, Lock, ShieldAlert } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type AccountType = "bank" | "upi"
export type VerificationStatus = "verified" | "pending" | "failed" | "locked"

export interface PayoutAccount {
    id: string
    type: AccountType
    name: string // Holder Name
    identifier: string // Masked Number or UPI ID
    bankName?: string // Only for bank
    ifsc?: string // Only for bank
    status: VerificationStatus
    isDefault: boolean
}

interface PayoutAccountCardProps {
    account: PayoutAccount
    onSetDefault: (id: string) => void
    onDelete: (id: string) => void
    onReverify?: (id: string) => void
    index?: number
}

export function PayoutAccountCard({ account, onSetDefault, onDelete, onReverify, index = 0 }: PayoutAccountCardProps) {
    const StatusIcon = {
        verified: CheckCircle2,
        pending: Clock,
        failed: AlertCircle,
        locked: Lock
    }[account.status]

    const statusColor = {
        verified: "text-green-600 bg-green-50 border-green-200",
        pending: "text-orange-600 bg-orange-50 border-orange-200",
        failed: "text-red-600 bg-red-50 border-red-200",
        locked: "text-rose-600 bg-rose-50 border-rose-200"
    }[account.status]

    const isActionDisabled = account.status === 'pending' || account.status === 'locked'

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            className="h-full"
        >
            <Card className={`relative p-5 transition-all duration-300 border h-full flex flex-col justify-between ${account.isDefault ? 'border-blue-500 shadow-md bg-blue-50/10' : account.status === 'locked' ? 'border-rose-200 bg-rose-50/10' : 'border-slate-200 hover:border-blue-300 hover:shadow-sm'}`}>
                <div className="flex items-start justify-between gap-4">

                    {/* Icon & Details */}
                    <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl border ${account.type === 'upi' ? 'bg-purple-50 border-purple-100' : 'bg-blue-50 border-blue-100'}`}>
                            {account.type === 'upi' ? (
                                <Smartphone className={`w-6 h-6 ${account.type === 'upi' ? 'text-purple-600' : 'text-blue-600'}`} />
                            ) : (
                                <Building2 className="w-6 h-6 text-blue-600" />
                            )}
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-slate-900">
                                    {account.type === 'upi' ? 'UPI ID' : account.bankName || 'Bank Account'}
                                </h3>
                                {account.isDefault && (
                                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-[10px] px-2 h-5 gap-1">
                                        <Star className="w-3 h-3 fill-current" />
                                        Default
                                    </Badge>
                                )}
                            </div>
                            <p className="text-lg font-mono text-slate-700 tracking-tight">
                                {account.identifier}
                            </p>
                            <p className="text-sm text-slate-500">
                                {account.name} {account.ifsc && `• ${account.ifsc}`}
                            </p>
                        </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex flex-col items-end gap-3">
                        <Badge variant="outline" className={`gap-1.5 pl-1.5 pr-2.5 py-1 ${statusColor}`}>
                            <StatusIcon className="w-3.5 h-3.5" />
                            <span className="capitalize">{account.status}</span>
                        </Badge>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600">
                                    <MoreVertical className="w-4 h-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                    disabled={account.isDefault || account.status !== 'verified'}
                                    onClick={() => onSetDefault(account.id)}
                                    className="cursor-pointer"
                                >
                                    <Star className="w-4 h-4 mr-2" />
                                    Set as Default
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => onDelete(account.id)}
                                    disabled={account.isDefault}
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                                >
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Remove Account
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                {/* Verification Helper Text & Actions */}
                <div>
                    {account.status === 'pending' && (
                        <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5" />
                            Verification in progress. Small deposit will be made within 24hrs.
                        </div>
                    )}
                    {account.status === 'failed' && (
                        <div className="mt-4 pt-3 border-t border-red-50 flex items-center justify-between gap-2">
                            <p className="text-xs text-red-600 flex items-center gap-2">
                                <AlertCircle className="w-3.5 h-3.5" />
                                Verification failed. Please check details.
                            </p>
                            {onReverify && (
                                <Button variant="link" size="sm" className="h-auto p-0 text-red-600 font-semibold" onClick={() => onReverify(account.id)}>
                                    Reconnect
                                </Button>
                            )}
                        </div>
                    )}
                    {account.status === 'locked' && (
                        <div className="mt-4 pt-3 border-t border-rose-100 flex items-center justify-between gap-2">
                            <p className="text-xs text-rose-700 flex items-center gap-2">
                                <ShieldAlert className="w-3.5 h-3.5" />
                                Security Lock: Suspicious activity detected.
                            </p>
                            {onReverify && (
                                <Button size="sm" className="h-7 text-xs bg-rose-600 hover:bg-rose-700 text-white border-none" onClick={() => onReverify(account.id)}>
                                    Verify Identity
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            </Card>
        </motion.div>
    )
}
