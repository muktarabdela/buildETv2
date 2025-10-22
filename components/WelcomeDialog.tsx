// components/WelcomeDialog.tsx
'use client';

import { User } from '@supabase/supabase-js';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WelcomeDialogProps {
    user: User;
    onClose: () => void;
    onCompleteRedirect: () => void;
}

export default function WelcomeDialog({ user, onCompleteRedirect, onClose }: WelcomeDialogProps) {
    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
            <Card className="w-full max-w-md bg-card border-border shadow-xl">
                <CardHeader>
                    <CardTitle className="text-center text-card-foreground text-2xl font-semibold">
                        🎉 Welcome to Build Ethiopia!
                    </CardTitle>
                    <p className="text-center text-muted-foreground mt-2">
                        We're excited to have you! Let's quickly set up your profile.
                    </p>
                </CardHeader>
                <CardContent className="space-y-5">
                    <div className="text-muted-foreground text-sm bg-accent/40 p-4 rounded-lg border border-border">
                        <p className="font-medium text-foreground mb-2">Completing your profile helps you:</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>Showcase your skills & experience</li>
                            <li>Connect with peers</li>
                            <li>Share projects & contributions</li>
                        </ul>
                    </div>
                    {/* MODIFICATION: Updated button container for better responsiveness */}
                    <div className="flex flex-col sm:flex-row-reverse justify-center items-center gap-3 pt-2">
                        <Button
                            onClick={onCompleteRedirect}
                            className="w-full sm:w-auto px-8 cursor-pointer"
                            size="lg"
                        >
                            Complete Your Profile
                        </Button>
                        <Button
                            onClick={onClose}
                            variant="outline" // Secondary action style
                            className="w-full sm:w-auto px-8 cursor-pointer"
                            size="lg"
                        >
                            Skip for Now
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <style jsx global>{`
              @keyframes fadeIn {
                from { opacity: 0; transform: scale(0.95); }
                to { opacity: 1; transform: scale(1); }
              }
              .animate-fade-in {
                animation: fadeIn 0.3s ease-out forwards;
              }
            `}</style>
        </div>
    );
}