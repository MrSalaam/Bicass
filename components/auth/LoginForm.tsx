'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '../common/Button';
import { authService } from '@/lib/auth';
import { useAuthStore } from '@/store/authStore';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    const setUser = useAuthStore((state) => state.setUser);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const tokens = await authService.login({ email, password });
            localStorage.setItem('access_token', tokens.access_token);
            localStorage.setItem('refresh_token', tokens.refresh_token);

            const user = await authService.getProfile();
            setUser(user);

            router.push('/profile');
        } catch (err: unknown) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : 'Login failed. Please check your credentials.';
            const axiosError = err as { response?: { data?: { message?: string } } };
            setError(axiosError.response?.data?.message || errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
            <h2 className="text-3xl font-bold text-center mb-8 text-secondary">Welcome Back</h2>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
                    {error}
                </div>
            )}

            <div className="mb-4">
                <label className="block text-sm font-medium mb-2 text-gray-700">Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="john@mail.com"
                    required
                />
            </div>

            <div className="mb-8">
                <label className="block text-sm font-medium mb-2 text-gray-700">Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="••••••••"
                    required
                />
            </div>

            <Button type="submit" className="w-full rounded-lg" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
            </Button>

            <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                    Demo Credentials: <br />
                    <span className="font-mono bg-gray-100 px-1 rounded">john@mail.com</span> / <span className="font-mono bg-gray-100 px-1 rounded">changeme</span>
                </p>
            </div>
        </form>
    );
}
