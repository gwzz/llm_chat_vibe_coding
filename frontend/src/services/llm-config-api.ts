// Service for LLM configuration validation and management
import apiClient from './api';

interface LLMConfig {
  name: string;
  model_name: string;
  api_endpoint: string;
  api_key: string;
}

interface LLMConfigResponse {
  id: string;
  name: string;
  model_name: string;
  api_endpoint: string;
  created_at: string;
  updated_at: string;
  is_default: boolean;
}

interface ValidateResponse {
  valid: boolean;
  message: string;
}

class LLMConfigService {
  private basePath = '/llm-configurations';

  async getAll(): Promise<LLMConfigResponse[]> {
    const response = await apiClient.get(this.basePath);
    return response.data.llm_configurations || response.data;
  }

  async create(config: LLMConfig): Promise<LLMConfigResponse> {
    const response = await apiClient.post(this.basePath, config);
    return response.data;
  }

  async update(id: string, config: Partial<LLMConfig>): Promise<LLMConfigResponse> {
    const response = await apiClient.put(`${this.basePath}/${id}`, config);
    return response.data;
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${this.basePath}/${id}`);
  }

  async validate(id: string): Promise<ValidateResponse> {
    const response = await apiClient.post(`${this.basePath}/${id}/validate`);
    return response.data;
  }

  async setDefault(id: string): Promise<{message: string}> {
    const response = await apiClient.post(`${this.basePath}/${id}/set-default`);
    return response.data;
  }
}

export default new LLMConfigService();