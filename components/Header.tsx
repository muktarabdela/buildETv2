// components/Navbar.tsx (or Header.tsx)

'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
// import logo from "../public/logo.png" // You can use this if you prefer an image logo

import {
    Bell,
    Menu,
    X,
    LogOut,
    Code,
    Search,
    Users,
    Home,
    UserRound,
    Settings,
    FolderPlus
} from 'lucide-react';
import { Button } from './ui/button';
// import { supabase } from '@/lib/supabase'; // Commented out
// import { useAuth } from './AuthProvider'; // Commented out
import { Skeleton } from './ui/skeleton';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ThemeToggle } from './theme-toggle'; // Import the theme toggle

export function Header() {
    // --- BACKEND LOGIC COMMENTED OUT ---
    // const { user, session, requireProfileCompletion, loading } = useAuth();

    // --- Placeholder data for UI development ---
    const user = {
        id: '123-abc',
        email: 'developer@example.com',
        user_metadata: {
            avatar_url: 'https://avatars.githubusercontent.com/u/123456789?v=4' // Placeholder avatar
        }
    };
    const profile = {
        username: 'dev-user',
        full_name: 'Dev User',
        role: 'developer'
    };
    const session = user; // Simulate a session
    // --- End of placeholder data ---

    const router = useRouter();
    const pathname = usePathname();
    const [unreadCount, setUnreadCount] = useState(3); // Static value for UI
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    /*
    useEffect(() => {
        async function getSession() {
            setIsLoading(true);
            try {
                if (user) {
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('*')
                        .eq('id', user?.id)
                        .single();
                    setProfile(profile);

                    if (profile?.role === 'developer') {
                        const { count, error } = await supabase
                            .from('contact_requests')
                            .select('*', { count: 'exact', head: true })
                            .eq('developer_id', user.id)
                            .eq('is_read', false);

                        if (!error) {
                            setUnreadCount(count || 0);
                        }
                    }
                }
            } catch (error) {
                console.error('Error fetching session data:', error);
            } finally {
                setIsLoading(false);
            }
        }

        getSession();
    }, [session, user]);
    */

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
    const closeMobileMenu = () => setMobileMenuOpen(false);
    const isActive = (path: string) => pathname === path;

    const signOut = async () => {
        // await supabase.auth.signOut();
        // window.location.href = '/';
        console.log("Signing out...");
    }

    const handleAddProject = async () => {
        // if (!user) {
        //     router.push('/login');
        //     return;
        // }
        // const complete = await requireProfileCompletion();
        // if (!complete) return;
        router.push('/projects/new');
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16 max-w-7xl mx-auto">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center space-x-2 group"
                        onClick={closeMobileMenu}
                        aria-label="BuildUtopia Home"
                    >
                        <span className="relative flex items-center justify-center w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg shadow-lg">
                            <Code className="w-5 h-5 text-primary-foreground" />
                        </span>
                        <span className="text-2xl font-serif font-bold text-foreground tracking-tight leading-tight">
                            Build
                            <span className="italic text-xl font-light text-primary/90">Utopia</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-1">
                        <Link
                            href="/"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive('/')
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                }`}
                        >
                            <div className="flex items-center space-x-1.5">
                                <Home className="h-4 w-4" />
                                <span>Home</span>
                            </div>
                        </Link>
                        <Link
                            href="/projects"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive('/projects')
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                }`}
                        >
                            <div className="flex items-center space-x-1.5">
                                <Search className="h-4 w-4" />
                                <span>Explore</span>
                            </div>
                        </Link>
                        {profile?.role === 'developer' && (
                            <div
                                onClick={handleAddProject}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1.5 cursor-pointer ${isActive('/projects/new')
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                    }`}
                            >
                                <FolderPlus className="h-4 w-4 " />
                                <span>Post Project</span>
                            </div>
                        )}
                        <Link
                            href="/developers"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive('/developers')
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                }`}
                        >
                            <div className="flex items-center space-x-1.5">
                                <Users className="h-4 w-4" />
                                <span>Developers</span>
                            </div>
                        </Link>
                    </nav>

                    {/* User Actions */}
                    <div className="flex items-center space-x-2">
                        {user ? (
                            <>
                                <Link
                                    href="/profile/notifications"
                                    className="relative p-2 text-muted-foreground hover:text-primary rounded-full hover:bg-accent focus:ring-2 focus:ring-ring focus:outline-none"
                                >
                                    <Bell className="h-5 w-5" />
                                    {unreadCount > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                            {unreadCount > 9 ? '9+' : unreadCount}
                                        </span>
                                    )}
                                </Link>

                                {/* Theme Toggle for Desktop */}
                                <div className="hidden md:block">
                                    <ThemeToggle />
                                </div>

                                {/* Dropdown Menu */}
                                <DropdownMenu.Root>
                                    <DropdownMenu.Trigger asChild>
                                        <button
                                            className="hidden md:flex items-center space-x-2 p-1 text-muted-foreground hover:text-primary rounded-full hover:bg-accent focus:outline-none"
                                            aria-label="Open user menu"
                                        >
                                            {user?.user_metadata?.avatar_url ? (
                                                <Image
                                                    src={user.user_metadata.avatar_url}
                                                    alt="User Avatar"
                                                    width={32}
                                                    height={32}
                                                    className="w-8 h-8 rounded-full object-cover"
                                                />
                                            ) : (
                                                <UserRound className="h-5 w-5" />
                                            )}
                                        </button>
                                    </DropdownMenu.Trigger>
                                    <DropdownMenu.Content
                                        className="min-w-[240px] bg-card border border-border rounded-xl shadow-lg mt-2 p-2"
                                        sideOffset={8}
                                        align="end"
                                    >
                                        <div className="flex items-center space-x-3 px-2 py-3 border-b border-border mb-2">
                                            {user?.user_metadata?.avatar_url && (
                                                <Image
                                                    src={user.user_metadata.avatar_url}
                                                    alt="User Avatar"
                                                    width={40}
                                                    height={40}
                                                    className="w-10 h-10 rounded-full object-cover"
                                                />
                                            )}
                                            <div>
                                                <div className="text-card-foreground font-semibold text-base truncate">
                                                    {profile?.full_name || profile?.username || "User"}
                                                </div>
                                                <div className="text-xs text-muted-foreground truncate">
                                                    {user?.email}
                                                </div>
                                            </div>
                                        </div>
                                        <DropdownMenu.Item
                                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-card-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent transition-colors cursor-pointer"
                                            onSelect={() => { router.push(`/${profile?.username}`); closeMobileMenu(); }}
                                        >
                                            <UserRound className="h-5 w-5" />
                                            <span>Profile</span>
                                        </DropdownMenu.Item>
                                        <DropdownMenu.Item
                                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-card-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent transition-colors cursor-pointer"
                                            onSelect={() => { router.push(`/${profile?.username}/setting`); closeMobileMenu(); }}
                                        >
                                            <Settings className="h-5 w-5" />
                                            <span>Settings</span>
                                        </DropdownMenu.Item>
                                        <DropdownMenu.Separator className="my-2 h-px bg-border" />
                                        <DropdownMenu.Item
                                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-destructive hover:bg-destructive hover:text-destructive-foreground focus:bg-destructive focus:text-destructive-foreground transition-colors cursor-pointer"
                                            onClick={signOut}
                                        >
                                            <LogOut className="h-5 w-5" />
                                            <span>Log Out</span>
                                        </DropdownMenu.Item>
                                    </DropdownMenu.Content>
                                </DropdownMenu.Root>
                            </>
                        ) : (
                            <>
                                <ThemeToggle />
                                <Link href="/login" className="hidden md:block">
                                    <Button size="sm">Log In</Button>
                                </Link>
                            </>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-accent"
                            onClick={toggleMobileMenu}
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-background/95 backdrop-blur-sm border-t border-border">
                    <div className="container mx-auto px-4 py-3 space-y-2">
                        {/* Mobile Navigation Links */}
                        <Link href="/" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/') ? 'text-primary bg-accent' : 'text-foreground hover:bg-accent'}`} onClick={closeMobileMenu}>Home</Link>
                        <Link href="/projects" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/projects') ? 'text-primary bg-accent' : 'text-foreground hover:bg-accent'}`} onClick={closeMobileMenu}>Explore</Link>
                        {profile?.role === 'developer' && <div onClick={() => { handleAddProject(); closeMobileMenu(); }} className={`block px-3 py-2 rounded-md text-base font-medium cursor-pointer ${isActive('/projects/new') ? 'text-primary bg-accent' : 'text-foreground hover:bg-accent'}`}>Post Project</div>}
                        <Link href="/developers" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/developers') ? 'text-primary bg-accent' : 'text-foreground hover:bg-accent'}`} onClick={closeMobileMenu}>Developers</Link>

                        <div className="border-t border-border pt-4 mt-4 space-y-2">
                            {user ? (
                                <>
                                    <Link href={`/${profile?.username}`} className="flex items-center gap-3 px-3 py-2 text-foreground" onClick={closeMobileMenu}><UserRound className="h-5 w-5" /> Profile</Link>
                                    <Link href={`/${profile?.username}/setting`} className="flex items-center gap-3 px-3 py-2 text-foreground" onClick={closeMobileMenu}><Settings className="h-5 w-5" /> Settings</Link>
                                    <div className="flex items-center justify-between px-3 py-2 text-foreground">
                                        <span>Switch Theme</span>
                                        <ThemeToggle />
                                    </div>
                                    <div onClick={signOut} className="flex items-center gap-3 px-3 py-2 text-destructive cursor-pointer"><LogOut className="h-5 w-5" /> Log Out</div>
                                </>
                            ) : (
                                <>
                                    <div className="flex items-center justify-between px-3 py-2 text-foreground">
                                        <span>Switch Theme</span>
                                        <ThemeToggle />
                                    </div>
                                    <Link href="/login" onClick={closeMobileMenu}><Button className="w-full">Login</Button></Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}