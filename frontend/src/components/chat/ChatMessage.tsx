'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ChatMessageProps {
  content: string;
  role: 'user' | 'assistant';
  timestamp?: string;
  className?: string;
}

export function ChatMessage({ content, role, timestamp, className }: ChatMessageProps) {
  return (
    <div className={cn(
      "flex",
      role === 'user' ? 'justify-end' : 'justify-start',
      className
    )}>
      <div
        className={cn(
          "max-w-[80%] rounded-lg p-3",
          role === 'user'
            ? 'bg-blue-500 text-white rounded-br-none'
            : 'bg-gray-200 text-gray-800 rounded-bl-none'
        )}
      >
        <div className="text-sm">{content}</div>
        {timestamp && (
          <div className="text-xs opacity-70 mt-1">
            {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        )}
      </div>
    </div>
  );
}