'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SendHorizonal, MessageSquare, Trash2, Plus, Bot, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

// Mock interfaces (in a real app, these would be imported from a shared types file)
interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
}

interface Conversation {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  llm_config_id?: string;
  knowledge_base_id?: string;
}

// Import real conversation service (in a real app, this would be imported from a service file)
import * as conversationApi from '@/services/conversation-api';

const conversationService = {
  async getAll(): Promise<Conversation[]> {
    try {
      return await conversationApi.default.getAll();
    } catch (error) {
      console.error('Error fetching conversations:', error);
      return [];
    }
  },

  async create(data: { title?: string }): Promise<Conversation> {
    try {
      return await conversationApi.default.create(data);
    } catch (error) {
      console.error('Error creating conversation:', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await conversationApi.default.delete(id);
    } catch (error) {
      console.error('Error deleting conversation:', error);
      throw error;
    }
  },

  async getMessages(conversationId: string): Promise<Message[]> {
    try {
      return await conversationApi.default.getMessages(conversationId);
    } catch (error) {
      console.error('Error fetching messages:', error);
      return [];
    }
  },

  async addMessage(conversationId: string, content: string): Promise<{user_message: Message, assistant_response: Message}> {
    try {
      const response = await conversationApi.default.addMessage(conversationId, content);
      // Transform the response to match expected format
      return {
        user_message: response.user_message,
        assistant_response: response.assistant_response || response.llm_response
      };
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }
};

// ChatMessage component
function ChatMessage({ content, role, timestamp }: { content: string; role: 'user' | 'assistant'; timestamp?: string }) {
  return (
    <div className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'} group`}>
      <div
        className={`max-w-[85%] rounded-2xl p-4 transition-all duration-200 ${
          role === 'user'
            ? 'bg-tech-gradient text-white rounded-br-md shadow-lg'
            : 'bg-muted text-foreground rounded-bl-md'
        }`}
      >
        <div className="flex items-start gap-2">
          <div className={`mt-0.5 ${role === 'user' ? 'text-white' : 'text-muted-foreground'}`}>
            {role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
          </div>
          <div className="text-sm leading-relaxed">{content}</div>
        </div>
        {timestamp && (
          <div className={`text-xs mt-2 ${role === 'user' ? 'text-white/80' : 'text-muted-foreground'}`}>
            {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        )}
      </div>
    </div>
  );
}

// ConversationSidebar component
function ConversationSidebar({
  currentConversationId,
  onConversationSelect,
  onNewConversation
}: {
  currentConversationId?: string;
  onConversationSelect: (id: string) => void;
  onNewConversation: () => void;
}) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  // Load conversations
  useEffect(() => {
    const loadConversations = async () => {
      try {
        setLoading(true);
        const data = await conversationService.getAll();
        setConversations(data);
      } catch (error) {
        console.error('Error loading conversations:', error);
      } finally {
        setLoading(false);
      }
    };

    loadConversations();
  }, []);

  const handleDeleteConversation = async (id: string) => {
    if (!confirm('确定要删除此对话吗？此操作不可恢复。')) {
      return;
    }

    try {
      await conversationService.delete(id);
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
    <Card className="h-full flex flex-col border-0 shadow-none">
      <CardContent className="p-4 flex flex-col flex-grow">
        <div className="mb-4">
          <Button 
            onClick={onNewConversation} 
            className="w-full group bg-tech-gradient hover:bg-tech-gradient-reverse text-white border-0"
            variant="default"
          >
            <Plus className="mr-2 h-4 w-4 transition-transform group-hover:rotate-90" /> 新建对话
          </Button>
        </div>
        
        <div className="flex-grow">
          <h3 className="text-sm font-semibold mb-3 text-muted-foreground">最近对话</h3>
          <ScrollArea className="h-[calc(100%-60px)] pr-2">
            <div className="space-y-1">
              {loading ? (
                <div className="text-center py-4 text-sm text-muted-foreground">
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-brand mr-2"></div>
                  加载中...
                </div>
              ) : conversations.length === 0 ? (
                <div className="text-center py-4 text-sm text-muted-foreground">暂无对话记录</div>
              ) : (
                conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                      currentConversationId === conversation.id
                        ? 'bg-tech-gradient text-white shadow-lg hover-glow'
                        : 'hover:bg-accent'
                    }`}
                    onClick={() => onConversationSelect(conversation.id)}
                  >
                    <div className="flex items-center truncate flex-1 min-w-0">
                      <MessageSquare className={`h-4 w-4 mr-2 flex-shrink-0 ${currentConversationId === conversation.id ? 'text-white' : 'text-muted-foreground'}`} />
                      <span className="truncate text-sm font-medium">{conversation.title}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0 flex-shrink-0 ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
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

// Main ChatPage component
export default function ChatPage() {
  const { token, loading: authLoading } = useAuth();
  const router = useRouter();
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [llmConfigId, setLlmConfigId] = useState<string>('');
  const [knowledgeBaseId, setKnowledgeBaseId] = useState<string>('');
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  // Check authentication
  useEffect(() => {
    if (!authLoading && !token) {
      router.push('/auth/login');
    }
  }, [token, authLoading, router]);

  // Load conversation messages if conversationId changes
  useEffect(() => {
    if (conversationId) {
      loadConversation(conversationId);
    } else {
      // Clear messages for new conversation
      setMessages([]);
    }
  }, [conversationId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Don't render if still checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-radial-subtle flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-tech-gradient"></div>
          <p className="mt-4 text-muted-foreground">加载中...</p>
        </div>
      </div>
    );
  }

  // Redirect if not authenticated
  if (!token) {
    return null; // Will redirect via useEffect
  }

  const loadConversation = async (id: string) => {
    try {
      setIsLoading(true);
      const conversationMessages = await conversationService.getMessages(id);
      setMessages(conversationMessages);
    } catch (error) {
      console.error('Error loading conversation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !conversationId) return;

    // Add user message to the chat immediately
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      role: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Send message to service and get response
      const response = await conversationService.addMessage(conversationId, inputValue);
      
      // Add both user and assistant messages
      setMessages(prev => [...prev, response.user_message, response.assistant_response]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message to the chat
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: '抱歉，处理您的消息时出现错误。请稍后重试。',
        role: 'assistant',
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewConversation = async () => {
    // In a real implementation, create a new conversation via API
    const newConversation = await conversationService.create({ title: '新对话' });
    setConversationId(newConversation.id);
  };

  const handleConversationSelect = (id: string) => {
    setConversationId(id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
      <div className="container mx-auto py-6 h-[calc(100vh-4rem)] flex flex-col">
        <Card className="flex-grow flex flex-col border-0 shadow-none">
          <CardHeader className="border-b">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <CardTitle className="text-xl">AI 对话</CardTitle>
                <CardDescription>
                  开始新的对话或继续现有对话
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                <Select value={llmConfigId} onValueChange={setLlmConfigId}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="选择模型" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="config1">GPT-4</SelectItem>
                    <SelectItem value="config2">Claude-3</SelectItem>
                    <SelectItem value="config3">本地模型</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={knowledgeBaseId} onValueChange={setKnowledgeBaseId}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="选择知识库" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kb1">通用知识</SelectItem>
                    <SelectItem value="kb2">公司文档</SelectItem>
                    <SelectItem value="kb3">个人笔记</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow p-0 flex">
            <div className="flex gap-0 h-full w-full">
              <div className="w-64 flex-shrink-0 border-r hidden md:block">
                <div className="h-full py-4">
                  <ConversationSidebar 
                    currentConversationId={conversationId || undefined}
                    onConversationSelect={handleConversationSelect}
                    onNewConversation={handleNewConversation}
                  />
                </div>
              </div>
              <div className="flex-grow flex flex-col min-w-0">
                <div className="flex-grow overflow-hidden pt-4">
                  <ScrollArea className="h-full px-4">
                    <div className="space-y-6 max-w-3xl mx-auto pb-4">
                      {messages.map((message) => (
                        <ChatMessage 
                          key={message.id} 
                          content={message.content} 
                          role={message.role} 
                          timestamp={message.timestamp} 
                        />
                      ))}
                      {isLoading && (
                        <div className="flex justify-start">
                          <div className="bg-muted text-foreground rounded-2xl rounded-bl-md p-4 max-w-[85%]">
                            <div className="flex items-center">
                              <Bot className="h-4 w-4 mr-2 text-muted-foreground" />
                              <span className="text-sm">思考中...</span>
                            </div>
                          </div>
                        </div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>
                </div>
                <div className="p-4 border-t">
                  <div className="flex space-x-2 max-w-3xl mx-auto">
                    <Input
                      value={inputValue}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="输入消息..."
                      disabled={isLoading || !conversationId}
                      className="flex-grow"
                    />
                    <Button 
                      onClick={handleSendMessage} 
                      disabled={isLoading || !conversationId || !inputValue.trim()}
                      variant="default"
                      size="icon"
                      className="px-4 bg-tech-gradient hover:bg-tech-gradient-reverse text-white border-0"
                    >
                      <SendHorizonal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
  );
}
