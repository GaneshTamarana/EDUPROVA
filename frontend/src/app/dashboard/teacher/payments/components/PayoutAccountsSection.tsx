"use client"

import React, { useState } from "react"
import { Plus, Building2, AlertTriangle, ShieldCheck, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PayoutAccountCard, PayoutAccount } from "./PayoutAccountCard"
import { AddAccountDialog } from "./AddAccountDialog"
import { toast } from "sonner"

// Initial Mock Data with a Locked Account for Demo
const MOCK_ACCOUNTS: PayoutAccount[] = [
    {
        id: "1",
        type: "upi",
        name: "Rahul Sharma",
        identifier: "rahul.dev@oksbi",
        status: "verified",
        isDefault: true
    },
    {
        id: "2",
        type: "bank",
        name: "Rahul Sharma",
        identifier: "XXXXXX8921",
        bankName: "HDFC Bank",
        ifsc: "HDFC0001234",
        status: "locked", // Mock locked status
        isDefault: false
    }
]

export function PayoutAccountsSection() {
    const [accounts, setAccounts] = useState<PayoutAccount[]>(MOCK_ACCOUNTS)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [reverifyId, setReverifyId] = useState<string | null>(null)

    // Check for any security issues
    const hasSecurityIssues = accounts.some(acc => acc.status === 'locked' || acc.status === 'failed')

    const handleAddAccount = (newAccountData: Omit<PayoutAccount, "id" | "status" | "isDefault">) => {
        // ... (existing add logic)
        const newAccount: PayoutAccount = {
            id: Math.random().toString(36).substr(2, 9),
            ...newAccountData,
            status: "pending",
            isDefault: accounts.length === 0
        }

        setAccounts([...accounts, newAccount])
        toast.success("Account added successfully! Verification initiated.")

        setTimeout(() => {
            setAccounts(prev => prev.map(acc =>
                acc.id === newAccount.id ? { ...acc, status: "verified" } : acc
            ))
            toast.success(`${newAccount.type === 'upi' ? 'UPI' : 'Bank'} account verified successfully!`)
        }, 5000)
    }

    const handleSetDefault = (id: string) => {
        setAccounts(prev => prev.map(acc => ({
            ...acc,
            isDefault: acc.id === id
        })))
        toast.success("Default payout account updated.")
    }

    const handleDelete = (id: string) => {
        const accountToDelete = accounts.find(a => a.id === id)
        if (accountToDelete?.isDefault) {
            toast.error("Cannot delete default account. Please set another default first.")
            return
        }
        setAccounts(prev => prev.filter(a => a.id !== id))
        toast.success("Account removed successfully.")
    }

    const handleReverify = (id: string) => {
        setReverifyId(id)
        // In a real app, this would open a specific re-verification flow
        // Here we simulate it by opening the add dialog to "update" details
        setIsDialogOpen(true)
    }

    // Wrap the dialog close to handle re-verify state reset
    const handleDialogChange = (open: boolean) => {
        setIsDialogOpen(open)
        if (!open) setReverifyId(null)
    }

    // Intercept add account to handle re-verification logic
    const handleReverifySubmit = (data: any) => {
        if (reverifyId) {
            setAccounts(prev => prev.map(acc =>
                acc.id === reverifyId ? {
                    ...acc,
                    ...data,
                    status: 'pending' // Reset to pending
                } : acc
            ))
            toast.info("Account details updated. Re-verification in progress.")

            // Simulate success
            setTimeout(() => {
                setAccounts(prev => prev.map(acc =>
                    acc.id === reverifyId ? { ...acc, status: "verified" } : acc
                ))
                toast.success("Account re-verified and unlocked!")
            }, 4000)

            setReverifyId(null)
        } else {
            handleAddAccount(data)
        }
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">

            {/* Security Alert Banner */}
            {hasSecurityIssues && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3">
                    <div className="p-2 bg-white rounded-full border border-rose-100 shadow-sm">
                        <ShieldAlert className="w-5 h-5 text-rose-600" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-rose-900">Action Required: Verify Payout Methods</h3>
                        <p className="text-sm text-rose-700 mt-1">
                            One or more of your accounts requires attention. Payouts to these accounts are temporarily paused until verification is complete.
                        </p>
                    </div>
                </div>
            )}

            {/* Header Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                <div>
                    <h2 className="text-xl font-bold text-slate-900">Payout Methods</h2>
                    <p className="text-sm text-slate-600 mt-1 max-w-xl">
                        Add and manage accounts to receive your earnings. Only verified accounts can receive payouts.
                    </p>
                </div>
                <Button onClick={() => setIsDialogOpen(true)} className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Account
                </Button>
            </div>

            {/* Accounts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {accounts.map((account, index) => (
                    <PayoutAccountCard
                        key={account.id}
                        account={account}
                        onSetDefault={handleSetDefault}
                        onDelete={handleDelete}
                        onReverify={handleReverify}
                        index={index}
                    />
                ))}

                {/* Empty State / Add Placeholder */}
                {accounts.length === 0 && (
                    <div className="col-span-full border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center">
                        <div className="p-4 bg-slate-50 rounded-full mb-4">
                            <Building2 className="w-8 h-8 text-slate-400" />
                        </div>
                        <h3 className="font-semibold text-slate-900">No Payout Accounts</h3>
                        <p className="text-sm text-slate-500 max-w-sm mt-1 mb-4">You haven't added any payout methods yet. Add one to start successfully receiving your earnings.</p>
                        <Button variant="outline" onClick={() => setIsDialogOpen(true)}>Add Payout Method</Button>
                    </div>
                )}
            </div>

            {/* Info Legend */}
            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100 text-sm text-amber-800">
                <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
                <p>
                    <strong>Important:</strong> Verification usually takes 24 hours. A small token amount (&lt; ₹2) will be deposited to verify bank accounts. Ensure details match your PAN card to avoid rejection.
                </p>
            </div>

            <AddAccountDialog
                open={isDialogOpen}
                onOpenChange={handleDialogChange}
                onAddAccount={handleReverifySubmit}
            />
        </div>
    )
}
