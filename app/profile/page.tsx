'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/lib/auth';
import ProfileCard from '@/components/profile/ProfileCard';

export default function ProfilePage() {
    const { user, setUser } = useAuthStore();
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const token = localStorage.getItem('access_token');
                if (!token) {
                    throw new Error('No token');
                }
                const profileData = await authService.getProfile();
                setUser(profileData);
            } catch (error) {
                router.push('/login');
            } finally {
                setLoading(false);
            }
        };

        if (!user) {
            loadProfile();
        } else {
            setLoading(false);
        }
    }, [router, setUser, user]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-20 px-4 bg-gray-50 flex items-center justify-center pt-32">
            <ProfileCard user={user} />
        </div>
    );
}
