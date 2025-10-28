'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import apiClient from '@/services/api';

interface User {
  id: string;
  username: string;
  email: string;
}

export default function ProfilePage() {
  const { user, token, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    username: '',
    email: ''
  });

  // 检查认证状态
  useEffect(() => {
    if (!authLoading && !token) {
      router.push('/auth/login');
    }
  }, [token, authLoading, router]);

  // 初始化用户数据
  useEffect(() => {
    if (user) {
      setUserData({
        username: user.username,
        email: user.email
      });
      setLoading(false);
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userData.username.trim() || !userData.email.trim()) {
      toast.error('请填写所有必填字段');
      return;
    }

    try {
      const response = await apiClient.put('/auth/me', {
        username: userData.username,
        email: userData.email
      });
      
      // 更新全局用户状态
      // 注意：在实际应用中，您可能需要通过某种方式更新全局用户状态
      // 这里我们只是显示成功消息
      toast.success('个人信息更新成功');
      setIsEditing(false);
    } catch (error: any) {
      console.error('更新个人信息失败:', error);
      toast.error(error.response?.data?.detail || '更新个人信息失败');
    }
  };

  // 如果仍在检查认证状态，显示加载指示器
  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  // 如果未认证，不渲染任何内容（将重定向）
  if (!token) {
    return null;
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>个人信息</CardTitle>
            <CardDescription>管理您的账户信息</CardDescription>
          </div>
          <Button onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? '取消' : '编辑信息'}
          </Button>
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">用户名 *</Label>
                  <Input
                    id="username"
                    value={userData.username}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserData({...userData, username: e.target.value})}
                    placeholder="输入用户名"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱 *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userData.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserData({...userData, email: e.target.value})}
                    placeholder="输入邮箱地址"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                  取消
                </Button>
                <Button type="submit">保存更改</Button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">用户ID</Label>
                  <p className="mt-1 text-sm">{user?.id}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">用户名</Label>
                  <p className="mt-1 text-sm">{user?.username}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">邮箱</Label>
                  <p className="mt-1 text-sm">{user?.email}</p>
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <Button variant="outline" onClick={logout}>
                  退出登录
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
