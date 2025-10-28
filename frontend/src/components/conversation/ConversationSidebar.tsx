'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2, MessageSquare, FileText } from 'lucide-react';
import apiClient from '@/services/api';

interface Conversation {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  llm_config_id?: string;
  knowledge_base_id?: string;
}

interface ConversationSidebarProps {
  currentConversationId?: string;
  onConversationSelect: (id: string) => void;
  onNewConversation: () => void;
}

export default function ConversationSidebar({
  currentConversationId,
  onConversationSelect,
  onNewConversation
}: ConversationSidebarProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  // Load conversations
  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      setLoading(true);
      // In a real implementation, fetch from API:
      // const response = await apiClient.get('/conversations');
      // setConversations(response.data.conversations);
      
      // For demo purposes, using mock data
      setConversations([
        {
          id: '1',
          title: 'Getting Started with LLMs',
          created_at: '2023-10-15T10:30:00Z',
          updated_at: '2023-10-15T11:45:00Z'
        },
        {
          id: '2',
          title: 'Project Planning Discussion',
          created_at: '2023-10-16T09:15:00Z',
          updated_at: '2023-10-16T10:30:00Z'
        },
        {
          id: '3',
          title: 'API Integration Questions',
          created_at: '2023-10-17T14:20:00Z',
          updated_at: '2023-10-17T15:45:00Z'
        }
      ]);
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNewConversation = () => {
    onNewConversation();
  };

  const handleDeleteConversation = async (id: string) => {
    if (!confirm('Are you sure you want to delete this conversation?')) {
      return;
    }

    try {
      // In a real implementation, delete via API:
      // await apiClient.delete(`/conversations/${id}`);
      
      // Update local state
      setConversations(conversations.filter(conv => conv.id !== id));
      
      // If we're deleting the current conversation, start a new one
      if (currentConversationId === id) {
        onNewConversation();
      }
    } catch (error) {
      console.error('Error deleting conversation:', error);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardContent className="p-4 flex flex-col flex-grow">
        <div className="mb-4">
          <Button 
            onClick={handleNewConversation} 
            className="w-full"
          >
            <Plus className="mr-2 h-4 w-4" /> New Chat
          </Button>
        </div>
        
        <div className="flex-grow">
          <h3 className="text-sm font-medium mb-2">Recent Chats</h3>
          <ScrollArea className="h-[calc(100%-60px)]">
            <div className="space-y-1">
              {loading ? (
                <div className="text-center py-4 text-sm text-gray-500">Loading...</div>
              ) : conversations.length === 0 ? (
                <div className="text-center py-4 text-sm text-gray-500">No conversations yet</div>
              ) : (
                conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`flex items-center justify-between p-2 rounded cursor-pointer ${
                      currentConversationId === conversation.id
                        ? 'bg-blue-100 border border-blue-300'
                        : 'hover:bg-gray-100'
                    }`}
                    onClick={() => onConversationSelect(conversation.id)}
                  >
                    <div className="flex items-center truncate">
                      <MessageSquare className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="truncate text-sm">{conversation.title}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 flex-shrink-0 ml-2"
                      onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                        e.stopPropagation();
                        handleDeleteConversation(conversation.id);
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
