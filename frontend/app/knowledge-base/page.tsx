'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Database, FileText, Plus, Trash2, Edit3 } from 'lucide-react';
import apiClient from '@/services/api';

interface KnowledgeBase {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string | null;
  status: string;
  documents_count: number;
}

export default function KnowledgeBasePage() {
  const { token, loading: authLoading } = useAuth();
  const router = useRouter();
  const [knowledgeBases, setKnowledgeBases] = useState<KnowledgeBase[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newKBName, setNewKBName] = useState('');
  const [newKBDescription, setNewKBDescription] = useState('');

  // 检查认证状态
  useEffect(() => {
    if (!authLoading && !token) {
      router.push('/auth/login');
    }
  }, [token, authLoading, router]);

  // 获取知识库列表
  useEffect(() => {
    if (token) {
      fetchKnowledgeBases();
    }
  }, [token]);

  const fetchKnowledgeBases = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/api/knowledge-bases');
      setKnowledgeBases(response.data);
    } catch (error) {
      console.error('获取知识库列表失败:', error);
      toast.error('获取知识库列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateKnowledgeBase = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newKBName.trim()) {
      toast.error('请输入知识库名称');
      return;
    }

    try {
      const response = await apiClient.post('/api/knowledge-bases', {
        name: newKBName,
        description: newKBDescription
      });
      
      setKnowledgeBases([...knowledgeBases, response.data]);
      setNewKBName('');
      setNewKBDescription('');
      setShowCreateForm(false);
      toast.success('知识库创建成功');
    } catch (error) {
      console.error('创建知识库失败:', error);
      toast.error('创建知识库失败');
    }
  };

  const handleDeleteKnowledgeBase = async (id: string, name: string) => {
    if (!confirm(`确定要删除知识库 "${name}" 吗？此操作不可恢复。`)) {
      return;
    }

    try {
      await apiClient.delete(`/api/knowledge-bases/${id}`);
      setKnowledgeBases(knowledgeBases.filter(kb => kb.id !== id));
      toast.success('知识库删除成功');
    } catch (error) {
      console.error('删除知识库失败:', error);
      toast.error('删除知识库失败');
    }
  };

  // 如果仍在检查认证状态，显示加载指示器
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-brand/5 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand"></div>
          <p className="mt-4 text-muted-foreground">加载中...</p>
        </div>
      </div>
    );
  }

  // 如果未认证，不渲染任何内容（将重定向）
  if (!token) {
    return null;
  }

  return (
    <div className="container mx-auto py-8">
      <Card className="border-0 shadow-none">
        <CardHeader className="flex flex-row items-center justify-between pb-6 border-b">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-brand/10 rounded-lg">
                <Database className="h-6 w-6 text-brand" />
              </div>
              <CardTitle className="text-2xl">知识库管理</CardTitle>
            </div>
            <CardDescription>管理您的知识库和文档</CardDescription>
          </div>
          <Button 
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="group"
          >
            <Plus className="mr-2 h-4 w-4 transition-transform group-hover:rotate-90" />
            {showCreateForm ? '取消' : '创建知识库'}
          </Button>
        </CardHeader>
        <CardContent className="pt-6">
          {showCreateForm && (
            <Card className="mb-8 border-brand/20 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Edit3 className="h-5 w-5 text-brand" />
                  创建新知识库
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateKnowledgeBase} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-medium">知识库名称 *</Label>
                    <Input
                      id="name"
                      value={newKBName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewKBName(e.target.value)}
                      placeholder="输入知识库名称"
                      required
                      className="py-5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="font-medium">描述</Label>
                    <Input
                      id="description"
                      value={newKBDescription}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewKBDescription(e.target.value)}
                      placeholder="输入知识库描述（可选）"
                      className="py-5"
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button type="submit" size="lg">
                      创建知识库
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div>
              <p className="mt-4 text-muted-foreground">加载知识库列表...</p>
            </div>
          ) : knowledgeBases.length === 0 ? (
            <div className="text-center py-16 rounded-xl border-2 border-dashed border-muted">
              <div className="mx-auto w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mb-4">
                <Database className="h-8 w-8 text-brand" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">暂无知识库</h3>
              <p className="text-muted-foreground mb-6">点击"创建知识库"按钮创建您的第一个知识库</p>
              <Button 
                onClick={() => setShowCreateForm(true)}
                size="lg"
              >
                <Plus className="mr-2 h-4 w-4" />
                创建知识库
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {knowledgeBases.map((kb) => (
                <Card 
                  key={kb.id} 
                  className="flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-muted"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-brand/10 rounded-lg">
                          <FileText className="h-5 w-5 text-brand" />
                        </div>
                        <CardTitle className="text-lg font-bold line-clamp-1">{kb.name}</CardTitle>
                      </div>
                    </div>
                    <CardDescription className="mt-3 line-clamp-2">
                      {kb.description || '暂无描述'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow pb-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <FileText className="h-4 w-4 mr-1" />
                        {kb.documents_count} 文档
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        kb.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {kb.status === 'active' ? '活跃' : '待处理'}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-3">
                      创建于 {new Date(kb.created_at).toLocaleDateString('zh-CN')}
                    </div>
                  </CardContent>
                  <div className="p-4 pt-0 flex justify-end space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      管理文档
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteKnowledgeBase(kb.id, kb.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
