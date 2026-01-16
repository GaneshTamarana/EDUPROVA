import React from 'react';

const mentorships = [
    {
        id: 1,
        title: "1:1 Backend Mentorship",
        students: 18,
        price: 5000,
        total: 90000,
    },
    {
        id: 2,
        title: "Resume Review Session",
        students: 45,
        price: 1500,
        total: 67500,
    },
    {
        id: 3,
        title: "Mock Interview Series",
        students: 12,
        price: 3000,
        total: 36000,
    }
];

export const MentorshipEarningsTable = () => {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-full">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Mentorship Earnings</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-zinc-50 dark:bg-zinc-800/50">
                        <tr>
                            <th className="px-4 py-3 rounded-l-lg">Mentorship Title</th>
                            <th className="px-4 py-3 text-right">Enrolled</th>
                            <th className="px-4 py-3 text-right">Price</th>
                            <th className="px-4 py-3 text-right rounded-r-lg">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mentorships.map((item) => (
                            <tr key={item.id} className="border-b border-zinc-100 dark:border-zinc-800 last:border-0 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">{item.title}</td>
                                <td className="px-4 py-3 text-right text-muted-foreground">{item.students}</td>
                                <td className="px-4 py-3 text-right text-muted-foreground">₹{item.price.toLocaleString()}</td>
                                <td className="px-4 py-3 text-right font-bold text-zinc-900 dark:text-zinc-100">₹{item.total.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
