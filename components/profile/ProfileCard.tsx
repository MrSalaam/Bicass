import Link from 'next/link';
import Button from '../common/Button';
import { User } from '@/lib/auth';

interface ProfileCardProps {
    user: User | null;
}

export default function ProfileCard({ user }: ProfileCardProps) {
    if (!user) return null;

    return (
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100 border-4 border-white shadow-md">
                    <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${user.name}&background=54BD95&color=fff`;
                        }}
                    />
                </div>
                <div className="text-center md:text-left">
                    <h1 className="text-3xl font-bold text-secondary mb-2">{user.name}</h1>
                    <p className="text-gray-500 mb-4">{user.email}</p>
                    <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium capitalize">
                        {user.role}
                    </span>
                </div>
            </div>

            <div className="border-t border-gray-100 pt-8">
                <h2 className="text-xl font-bold text-secondary mb-6">Account Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500 mb-1">User ID</p>
                        <p className="font-medium text-secondary text-lg">#{user.id}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500 mb-1">Email Address</p>
                        <p className="font-medium text-secondary text-lg">{user.email}</p>
                    </div>
                </div>
            </div>

            <div className="mt-10 flex justify-end">
                <Link href="/">
                    <Button variant="outline" className="rounded-lg">Back to Home</Button>
                </Link>
            </div>
        </div>
    );
}
