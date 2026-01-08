"use client"

import React, { useState } from "react"
import { Building2, Smartphone, Loader2, Check } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { PayoutAccount } from "./PayoutAccountCard" // Import type

// Fallback if RadioGroup is not available based on previous ls, but usually it is. 
// I'll stick to simple divs if I'm not sure, but let's assume standard UI elements or use standard HTML inputs styled with Tailwind.
// Actually, `list_dir` of `components/ui` didn't show `radio-group.tsx`. I should double check. 
// It listed 23 files. `radio-group.tsx` was NOT in the list.
// I will simulate RadioGroup behavior using Buttons or Divs.

interface AddAccountDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onAddAccount: (account: Omit<PayoutAccount, "id" | "status" | "isDefault">) => void
}

export function AddAccountDialog({ open, onOpenChange, onAddAccount }: AddAccountDialogProps) {
    const [step, setStep] = useState<1 | 2>(1)
    const [type, setType] = useState<"bank" | "upi">("upi")
    const [isLoading, setIsLoading] = useState(false)

    // Form States
    const [upiId, setUpiId] = useState("")
    const [holderName, setHolderName] = useState("")
    const [bankName, setBankName] = useState("")
    const [accountNumber, setAccountNumber] = useState("")
    const [ifsc, setIfsc] = useState("")

    const resetForm = () => {
        setStep(1)
        setUpiId("")
        setHolderName("")
        setBankName("")
        setAccountNumber("")
        setIfsc("")
        setIsLoading(false)
    }

    const handleSubmit = async () => {
        setIsLoading(true)
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500))

        const newAccount = {
            type,
            name: holderName,
            identifier: type === 'upi' ? upiId : `XXXXXX${accountNumber.slice(-4)}`,
            bankName: type === 'bank' ? bankName : undefined,
            ifsc: type === 'bank' ? ifsc : undefined,
        }

        onAddAccount(newAccount)
        setIsLoading(false)
        onOpenChange(false)
        resetForm()
    }

    return (
        <Dialog open={open} onOpenChange={(val) => { onOpenChange(val); if (!val) resetForm(); }}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add Payout Account</DialogTitle>
                    <DialogDescription>
                        {step === 1 ? "Choose how you want to receive payments." : "Enter your account details carefully."}
                    </DialogDescription>
                </DialogHeader>

                <div className="py-4">
                    {step === 1 ? (
                        <div className="grid grid-cols-2 gap-4">
                            <div
                                onClick={() => setType("upi")}
                                className={`cursor-pointer rounded-xl border-2 p-4 hover:bg-slate-50 transition-all flex flex-col items-center gap-3 ${type === "upi" ? "border-blue-600 bg-blue-50" : "border-slate-200"}`}
                            >
                                <div className={`p-3 rounded-full ${type === "upi" ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"}`}>
                                    <Smartphone className="w-6 h-6" />
                                </div>
                                <span className={`font-semibold ${type === "upi" ? "text-blue-700" : "text-slate-700"}`}>UPI ID</span>
                            </div>

                            <div
                                onClick={() => setType("bank")}
                                className={`cursor-pointer rounded-xl border-2 p-4 hover:bg-slate-50 transition-all flex flex-col items-center gap-3 ${type === "bank" ? "border-blue-600 bg-blue-50" : "border-slate-200"}`}
                            >
                                <div className={`p-3 rounded-full ${type === "bank" ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"}`}>
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <span className={`font-semibold ${type === "bank" ? "text-blue-700" : "text-slate-700"}`}>Bank Account</span>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                            {type === "upi" ? (
                                <>
                                    <div className="space-y-2">
                                        <Label>UPI ID</Label>
                                        <Input
                                            placeholder="username@upi"
                                            value={upiId}
                                            onChange={(e) => setUpiId(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Account Holder Name (Optional)</Label>
                                        <Input
                                            placeholder="Your Name"
                                            value={holderName}
                                            onChange={(e) => setHolderName(e.target.value)}
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="space-y-2">
                                        <Label>Account Holder Name</Label>
                                        <Input
                                            placeholder="As per bank records"
                                            value={holderName}
                                            onChange={(e) => setHolderName(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Bank Name</Label>
                                        <Input
                                            placeholder="e.g. HDFC Bank"
                                            value={bankName}
                                            onChange={(e) => setBankName(e.target.value)}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Account Number</Label>
                                            <Input
                                                type="password"
                                                placeholder="XXXXXXXX"
                                                value={accountNumber}
                                                onChange={(e) => setAccountNumber(e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>IFSC Code</Label>
                                            <Input
                                                placeholder="HDFC000..."
                                                className="uppercase"
                                                value={ifsc}
                                                onChange={(e) => setIfsc(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>

                <DialogFooter className="flex justify-between sm:justify-between gap-2">
                    {step === 2 && (
                        <Button variant="outline" onClick={() => setStep(1)} disabled={isLoading}>
                            Back
                        </Button>
                    )}
                    <div className="ml-auto w-full sm:w-auto">
                        {step === 1 ? (
                            <Button onClick={() => setStep(2)} className="w-full bg-blue-600 hover:bg-blue-700">
                                Continue
                            </Button>
                        ) : (
                            <Button
                                onClick={handleSubmit}
                                disabled={isLoading || (type === 'upi' ? !upiId : (!holderName || !accountNumber || !ifsc))}
                                className="w-full bg-blue-600 hover:bg-blue-700 min-w-[120px]"
                            >
                                {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Check className="w-4 h-4 mr-2" />}
                                {isLoading ? "Verifying..." : "Add Account"}
                            </Button>
                        )}
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
