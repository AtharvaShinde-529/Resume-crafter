'use client';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';

export default function DashboardPage() {
  const { isSignedIn } = useUser();

  if (!isSignedIn) {
    return <div className="flex min-h-screen items-center justify-center">Please sign in to view your dashboard.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Resumes</h1>
          <Link href="/builder/new" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            + Create New Resume
          </Link>
        </div>
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
          You haven't created any resumes yet.
          <br />
          <Link href="/builder/new" className="text-blue-600 hover:underline">
            Create your first resume →
          </Link>
        </div>
      </div>
    </div>
  );
}