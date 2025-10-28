'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Settings, ShieldCheck, Star, Trash2, ChevronLeft } from 'lucide-react';

// Mock interfaces
interface LLMConfig {
  id: string;
  name: string;
  model_name: string;
  api_endpoint: string;
  is_default: boolean;
  created_at: string;
}

// Mock LLM config service
const llmConfigService = {
  async getAll(): Promise<LLMConfig[]> {
    // Mock data
    return [
      {
        id: '1',
        name: 'OpenAI GPT-4',
        model_name: 'gpt-4',
        api_endpoint: 'https://api.openai.com/v1/chat/completions',
        is_default: true,
        created_at: '2023-10-15T10:30:00Z'
      },
      {
        id: '2',
        name: 'Anthropic Claude',
        model_name: 'claude-3-sonnet',
        api_endpoint: 'https://api.anthropic.com/v1/messages',
        is_default: false,
        created_at: '2023-10-16T14:20:00Z'
      }
    ];
  },

  async create(config: { name: string; model_name: string; api_endpoint: string; api_key: string }): Promise<LLMConfig> {
    // Mock create function
    return {
      id: (Date.now() + Math.random()).toString(),
      name: config.name,
      model_name: config.model_name,
      api_endpoint: config.api_endpoint,
      is_default: false, // New configs are not default
      created_at: new Date().toISOString()
    };
  },

  async update(id: string, config: Partial<{ name: string; model_name: string; api_endpoint: string }>): Promise<LLMConfig> {
    // Mock update function
    return {
      id,
      name: config.name || 'Updated Config',
      model_name: config.model_name || 'gpt-4',
      api_endpoint: config.api_endpoint || 'https://api.example.com',
      is_default: false,
      created_at: new Date().toISOString()
    };
  },

  async delete(id: string): Promise<void> {
    // Mock delete function
    console.log(`Deleted config ${id}`);
  },

  async validate(id: string): Promise<{ valid: boolean; message: string }> {
    // Mock validation
    return {
      valid: true,
      message: '配置有效'
    };
  },

  async setDefault(id: string): Promise<{ message: string }> {
    // Mock set default
    return {
      message: '默认配置更新成功'
    };
  }
};

export default function LLMConfigPage() {
  const [configs, setConfigs] = useState<LLMConfig[]>([]);
  const [newConfig, setNewConfig] = useState({
    name: '',
    model_name: '',
    api_endpoint: '',
    api_key: ''
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load existing configurations
  useEffect(() => {
    loadConfigs();
  }, []);

  const loadConfigs = async () => {
    try {
      setLoading(true);
      const data = await llmConfigService.getAll();
      setConfigs(data);
    } catch (error) {
      console.error('Error loading configs:', error);
      toast.error('加载LLM配置失败');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewConfig(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConfig.name || !newConfig.model_name || !newConfig.api_endpoint || !newConfig.api_key) {
      toast.error('请填写所有字段');
      return;
    }

    try {
      setSaving(true);
      const config = await llmConfigService.create(newConfig);
      setConfigs(prev => [...prev, config]);
      setNewConfig({
        name: '',
        model_name: '',
        api_endpoint: '',
        api_key: ''
      });
      toast.success('LLM配置保存成功');
    } catch (error) {
      console.error('Error saving config:', error);
      toast.error('保存LLM配置失败');
    } finally {
      setSaving(false);
    }
  };

  const handleValidateConfig = async (id: string) => {
    try {
      const result = await llmConfigService.validate(id);
      toast.success(result.message);
    } catch (error) {
      console.error('Error validating config:', error);
      toast.error('验证LLM配置失败');
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      await llmConfigService.setDefault(id);
      
      // Update local state to reflect new default
      const updatedConfigs = configs.map(config => ({
        ...config,
        is_default: config.id === id
      }));
      
      setConfigs(updatedConfigs);
      toast.success('默认配置更新成功');
    } catch (error) {
      console.error('Error setting default:', error);
      toast.error('设置默认配置失败');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除此配置吗？')) {
      return;
    }

    try {
      await llmConfigService.delete(id);
      setConfigs(configs.filter(config => config.id !== id));
      toast.success('配置删除成功');
    } catch (error) {
      console.error('Error deleting config:', error);
      toast.error('删除配置失败');
    }
  };

  return (
    <div className="container mx-auto py-8">
      <Card className="border-0 shadow-none">
        <CardHeader className="flex flex-row items-center justify-between pb-6 border-b">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-brand/10 rounded-lg">
                <Settings className="h-6 w-6 text-brand" />
              </div>
              <CardTitle className="text-2xl">大语言模型配置</CardTitle>
            </div>
            <CardDescription>
              配置您的LLM连接，包括模型名称、API端点和API密钥
            </CardDescription>
          </div>
          <Button variant="outline" asChild>
            <Link href="/chat">
              <ChevronLeft className="h-4 w-4 mr-2" />
              返回对话
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-8">
            <Card className="border-brand/20 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-brand" />
                  LLM配置
                </CardTitle>
                <CardDescription>管理您的LLM连接和设置</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveConfig} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-medium">配置名称</Label>
                      <Input
                        id="name"
                        name="name"
                        value={newConfig.name}
                        onChange={handleInputChange}
                        placeholder="例如：OpenAI GPT-4"
                        className="py-5"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="model_name" className="font-medium">模型名称</Label>
                      <Input
                        id="model_name"
                        name="model_name"
                        value={newConfig.model_name}
                        onChange={handleInputChange}
                        placeholder="例如：gpt-4, claude-3-sonnet"
                        className="py-5"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="api_endpoint" className="font-medium">API端点</Label>
                      <Input
                        id="api_endpoint"
                        name="api_endpoint"
                        value={newConfig.api_endpoint}
                        onChange={handleInputChange}
                        placeholder="https://api.example.com/v1/chat/completions"
                        className="py-5"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="api_key" className="font-medium">API密钥</Label>
                      <Input
                        id="api_key"
                        name="api_key"
                        type="password"
                        value={newConfig.api_key}
                        onChange={handleInputChange}
                        placeholder="输入您的API密钥"
                        className="py-5"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button type="submit" disabled={saving} size="lg">
                      {saving ? (
                        <>
                          <div className="mr-2 inline-block animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                          保存中...
                        </>
                      ) : '保存配置'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-none">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-brand" />
                  已保存的配置
                </CardTitle>
                <CardDescription>您已配置的LLM连接</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand"></div>
                    <p className="mt-4 text-muted-foreground">加载配置中...</p>
                  </div>
                ) : configs.length === 0 ? (
                  <div className="text-center py-12 rounded-xl border-2 border-dashed border-muted">
                    <div className="mx-auto w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mb-4">
                      <Settings className="h-8 w-8 text-brand" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-2">暂无配置</h3>
                    <p className="text-muted-foreground">尚未保存任何LLM配置</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {configs.map((config) => (
                      <div 
                        key={config.id} 
                        className="border rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-200 hover:shadow-md"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-bold text-lg">{config.name}</h3>
                            {config.is_default && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand/10 text-brand">
                                <Star className="h-3 w-3 mr-1" />
                                默认
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{config.model_name} • {config.api_endpoint}</p>
                          <p className="text-xs text-muted-foreground">
                            创建于 {new Date(config.created_at).toLocaleDateString('zh-CN')}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleValidateConfig(config.id)}
                            className="flex items-center"
                          >
                            <ShieldCheck className="h-4 w-4 mr-1" />
                            验证
                          </Button>
                          {!config.is_default && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleSetDefault(config.id)}
                              className="flex items-center"
                            >
                              <Star className="h-4 w-4 mr-1" />
                              设为默认
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(config.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10 flex items-center"
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            删除
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
