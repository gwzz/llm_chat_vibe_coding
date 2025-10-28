import React from 'react';
import { render, screen } from '@testing-library/react';
import { ChatMessage } from '../../components/chat/ChatMessage';

describe('ChatMessage', () => {
  it('should render user message correctly', () => {
    render(
      <ChatMessage 
        content="Hello, world!" 
        role="user" 
        timestamp="2023-10-15T10:30:00Z" 
      />
    );

    // Check that the message content is rendered
    expect(screen.getByText('Hello, world!')).toBeInTheDocument();
    
    // Check that user message styling is applied
    const messageContainer = screen.getByText('Hello, world!').closest('.rounded-lg');
    expect(messageContainer).toHaveClass('bg-blue-500');
    expect(messageContainer).toHaveClass('text-white');
    
    // Check that timestamp is rendered (actual format may vary by locale)
    expect(screen.getByText(/10:30|06:30/)).toBeInTheDocument();
  });

  it('should render assistant message correctly', () => {
    render(
      <ChatMessage 
        content="Hi there! How can I help?" 
        role="assistant" 
        timestamp="2023-10-15T10:31:00Z" 
      />
    );

    // Check that the message content is rendered
    expect(screen.getByText('Hi there! How can I help?')).toBeInTheDocument();
    
    // Check that assistant message styling is applied
    const messageContainer = screen.getByText('Hi there! How can I help?').closest('.rounded-lg');
    expect(messageContainer).toHaveClass('bg-gray-200');
    expect(messageContainer).toHaveClass('text-gray-800');
    
    // Check that timestamp is rendered (actual format may vary by locale)
    expect(screen.getByText(/10:31|06:31/)).toBeInTheDocument();
  });

  it('should render message without timestamp', () => {
    render(
      <ChatMessage 
        content="Message without timestamp" 
        role="user" 
      />
    );

    // Check that the message content is rendered
    expect(screen.getByText('Message without timestamp')).toBeInTheDocument();
    
    // Check that timestamp is not rendered
    const timestampElements = screen.queryAllByText(/\d{1,2}:\d{2}/);
    expect(timestampElements).toHaveLength(0);
  });
});