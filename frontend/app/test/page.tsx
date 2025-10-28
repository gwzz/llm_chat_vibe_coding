'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ButtonTestPage() {
  const [selectedButton, setSelectedButton] = useState<string | null>(null);

  const handleSelect = (buttonId: string) => {
    setSelectedButton(buttonId);
  };

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>按钮状态测试</CardTitle>
          <CardDescription>展示按钮选中和未选中状态的视觉区别</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-3">默认按钮样式</h3>
            <div className="flex flex-wrap gap-3">
              <Button>默认按钮</Button>
              <Button variant="outline">轮廓按钮</Button>
              <Button variant="secondary">次要按钮</Button>
              <Button variant="destructive">破坏性按钮</Button>
              <Button variant="ghost">幽灵按钮</Button>
              <Button variant="link">链接按钮</Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-3">选中/未选中状态按钮</h3>
            <div className="flex flex-wrap gap-3">
              <Button 
                variant={selectedButton === 'btn1' ? 'selected' : 'unselected'}
                onClick={() => handleSelect('btn1')}
              >
                选项 1
              </Button>
              <Button 
                variant={selectedButton === 'btn2' ? 'selected' : 'unselected'}
                onClick={() => handleSelect('btn2')}
              >
                选项 2
              </Button>
              <Button 
                variant={selectedButton === 'btn3' ? 'selected' : 'unselected'}
                onClick={() => handleSelect('btn3')}
              >
                选项 3
              </Button>
              <Button 
                variant={selectedButton === 'btn4' ? 'selected' : 'unselected'}
                onClick={() => handleSelect('btn4')}
              >
                选项 4
              </Button>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              当前选中: {selectedButton ? selectedButton : '无'}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-3">不同尺寸的选中/未选中按钮</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button 
                size="sm"
                variant={selectedButton === 'small' ? 'selected' : 'unselected'}
                onClick={() => handleSelect('small')}
              >
                小按钮
              </Button>
              <Button 
                variant={selectedButton === 'medium' ? 'selected' : 'unselected'}
                onClick={() => handleSelect('medium')}
              >
                中等按钮
              </Button>
              <Button 
                size="lg"
                variant={selectedButton === 'large' ? 'selected' : 'unselected'}
                onClick={() => handleSelect('large')}
              >
                大按钮
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
