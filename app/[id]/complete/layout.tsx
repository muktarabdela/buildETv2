// app/complete-profile/layout.tsx

import React from 'react';

export default function ProfileCompletionLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Replaced div with main for semantic correctness.
    // The background color will be inherited from the RootLayout's body.
    return (
        <main className="min-h-screen flex flex-col items-center p-4 pt-10 md:pt-16">
            <div className="w-full max-w-3xl"> {/* Increased max-width for better spacing */}
                {children}
            </div>
        </main>
    );
}