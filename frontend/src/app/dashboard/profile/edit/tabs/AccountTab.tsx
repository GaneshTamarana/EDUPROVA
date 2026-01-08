import React from 'react'

const AccountTab = () => {
    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Account Settings</h3>

                <div className="space-y-4">
                    <p className="text-sm text-gray-500">Manage your account settings and preferences here.</p>
                    {/* Placeholder for account settings */}
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <p className="text-sm text-gray-600">Account configuration options will appear here.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AccountTab
