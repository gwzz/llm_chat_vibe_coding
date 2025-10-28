'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

interface LLMConfig {
  id: string;
  name: string;
  model_name: string;
  api_endpoint: string;
  is_default: boolean;
  created_at: string;
}

export default function LLMConfigComponent() {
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
      // In a real implementation, fetch from API:
      // const response = await fetch('/api/llm-configurations');
      // const data = await response.json();
      
      // For demo purposes, using mock data
      setConfigs([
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
      ]);
    } catch (error) {
      console.error('Error loading configs:', error);
      toast.error('Failed to load LLM configurations');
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
      toast.error('Please fill in all fields');
      return;
    }

    try {
      setSaving(true);
      // In a real implementation, save to API:
      // const response = await fetch('/api/llm-configurations', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newConfig)
      // });
      
      // For demo purposes, just add to local state
      const newConfigObj: LLMConfig = {
        id: Date.now().toString(),
        name: newConfig.name,
        model_name: newConfig.model_name,
        api_endpoint: newConfig.api_endpoint,
        is_default: configs.length === 0, // Make first config default
        created_at: new Date().toISOString()
      };
      
      setConfigs(prev => [...prev, newConfigObj]);
      setNewConfig({
        name: '',
        model_name: '',
        api_endpoint: '',
        api_key: ''
      });
      toast.success('LLM configuration saved successfully');
    } catch (error) {
      console.error('Error saving config:', error);
      toast.error('Failed to save LLM configuration');
    } finally {
      setSaving(false);
    }
  };

  const handleValidateConfig = async (id: string) => {
    try {
      // In a real implementation, validate via API:
      // const response = await fetch(`/api/llm-configurations/${id}/validate`, {
      //   method: 'POST'
      // });
      // const data = await response.json();
      
      // For demo purposes, just show success
      toast.success('Configuration validated successfully');
    } catch (error) {
      console.error('Error validating config:', error);
      toast.error('Failed to validate LLM configuration');
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      // In a real implementation, set as default via API:
      // const response = await fetch(`/api/llm-configurations/${id}/set-default`, {
      //   method: 'POST'
      // });
      
      // Update local state
      const updatedConfigs = configs.map(config => ({
        ...config,
        is_default: config.id === id
      }));
      
      setConfigs(updatedConfigs);
      toast.success('Default configuration updated successfully');
    } catch (error) {
      console.error('Error setting default:', error);
      toast.error('Failed to set default configuration');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this configuration?')) {
      return;
    }

    try {
      // In a real implementation, delete via API:
      // await fetch(`/api/llm-configurations/${id}`, {
      //   method: 'DELETE'
      // });
      
      // Update local state
      setConfigs(configs.filter(config => config.id !== id));
      toast.success('Configuration deleted successfully');
    } catch (error) {
      console.error('Error deleting config:', error);
      toast.error('Failed to delete LLM configuration');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>LLM Configuration</CardTitle>
          <CardDescription>Manage your LLM connections and settings</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveConfig} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Configuration Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={newConfig.name}
                  onChange={handleInputChange}
                  placeholder="e.g., OpenAI GPT-4"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model_name">Model Name</Label>
                <Input
                  id="model_name"
                  name="model_name"
                  value={newConfig.model_name}
                  onChange={handleInputChange}
                  placeholder="e.g., gpt-4, claude-3-sonnet"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="api_endpoint">API Endpoint</Label>
                <Input
                  id="api_endpoint"
                  name="api_endpoint"
                  value={newConfig.api_endpoint}
                  onChange={handleInputChange}
                  placeholder="https://api.example.com/v1/chat/completions"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="api_key">API Key</Label>
                <Input
                  id="api_key"
                  name="api_key"
                  type="password"
                  value={newConfig.api_key}
                  onChange={handleInputChange}
                  placeholder="Enter your API key"
                />
              </div>
            </div>
            <Button type="submit" disabled={saving} className="w-full md:w-auto">
              {saving ? 'Saving...' : 'Save Configuration'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Saved Configurations</CardTitle>
          <CardDescription>Your configured LLM connections</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div>Loading configurations...</div>
          ) : configs.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No LLM configurations saved yet
            </div>
          ) : (
            <div className="space-y-4">
              {configs.map((config) => (
                <div key={config.id} className="border rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold">{config.name}</h3>
                    <p className="text-sm text-gray-600">{config.model_name} • {config.api_endpoint}</p>
                    <p className="text-xs text-gray-500">
                      Created: {new Date(config.created_at).toLocaleDateString()}
                    </p>
                    {config.is_default && (
                      <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                        Default
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleValidateConfig(config.id)}
                    >
                      Validate
                    </Button>
                    {!config.is_default && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetDefault(config.id)}
                      >
                        Set Default
                      </Button>
                    )}
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(config.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}