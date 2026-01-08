import React from 'react';

const payments = [
    {
        id: 1,
        month: "January 2024",
        courseEarnings: 45000,
        mentorshipEarnings: 10000,
        total: 55000,
        status: "Paid"
    },
    {
        id: 2,
        month: "February 2024",
        courseEarnings: 52000,
        mentorshipEarnings: 8000,
        total: 60000,
        status: "Paid"
    },
    {
        id: 3,
        month: "March 2024",
        courseEarnings: 48000,
        mentorshipEarnings: 12000,
        total: 60000,
        status: "Pending"
    }
];

export const MonthlyPaymentsTable = () => {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-full">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Payment History</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-zinc-50 dark:bg-zinc-800/50">
                        <tr>
                            <th className="px-4 py-3 rounded-l-lg">Month</th>
                            <th className="px-4 py-3 text-right">Courses</th>
                            <th className="px-4 py-3 text-right">Mentorship</th>
                            <th className="px-4 py-3 text-right">Total</th>
                            <th className="px-4 py-3 text-right rounded-r-lg">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map((payment) => (
                            <tr key={payment.id} className="border-b border-zinc-100 dark:border-zinc-800 last:border-0 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">{payment.month}</td>
                                <td className="px-4 py-3 text-right text-muted-foreground">₹{payment.courseEarnings.toLocaleString()}</td>
                                <td className="px-4 py-3 text-right text-muted-foreground">₹{payment.mentorshipEarnings.toLocaleString()}</td>
                                <td className="px-4 py-3 text-right font-bold text-zinc-900 dark:text-zinc-100">₹{payment.total.toLocaleString()}</td>
                                <td className="px-4 py-3 text-right">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${payment.status === 'Paid'
                                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                            : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                                        }`}>
                                        {payment.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
