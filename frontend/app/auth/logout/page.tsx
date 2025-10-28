'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    // Simulate calling the logout API
    localStorage.removeItem('access_token');
    toast.success('You have been logged out successfully');
    
    // Redirect to login after a delay to show the message
    const timer = setTimeout(() => {
      router.push('/auth/login');
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Logging Out</CardTitle>
          <CardDescription>
            You are being logged out of your account
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-gray-600">You have been successfully logged out.</p>
          <p className="text-gray-600 mt-2">Redirecting to login page...</p>
        </CardContent>
      </Card>
    </div>
  );
}