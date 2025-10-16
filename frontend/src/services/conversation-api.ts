// Service for conversation management
import apiClient from './api';

interface Conversation {
  id: string;
  title: string;
  llm_config_id?: string;
  knowledge_base_id?: string;
  created_at: string;
  updated_at: string;
}

interface CreateConversationData {
  title?: string;
  llm_config_id?: string;
  knowledge_base_id?: string;
}

class ConversationService {
  private basePath = '/conversations';

  async getAll(): Promise<Conversation[]> {
    const response = await apiClient.get(this.basePath);
    return response.data.conversations || response.data;
  }

  async create(data: CreateConversationData): Promise<Conversation> {
    const response = await apiClient.post(this.basePath, data);
    return response.data;
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${this.basePath}/${id}`);
  }

  async getMessages(conversationId: string): Promise<any[]> {
    const response = await apiClient.get(`${this.basePath}/${conversationId}/messages`);
    return response.data.messages || response.data;
  }

  async addMessage(conversationId: string, content: string): Promise<any> {
    const response = await apiClient.post(`${this.basePath}/${conversationId}/messages`, { content });
    return response.data;
  }
}

export default new ConversationService();