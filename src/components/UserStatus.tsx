'use client';
import { useUser } from '@clerk/nextjs';

export default function UserStatus() {
  const { isSignedIn, user } = useUser();
  
  if (!isSignedIn) return <div className="text-center text-gray-500 py-2">❌ Not signed in</div>;
  return <div className="text-center text-green-600 py-2">✅ Signed in as {user?.emailAddresses[0]?.emailAddress}</div>;
}