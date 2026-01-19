'use client';

import { useState, useEffect, useRef } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Sparkles, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function TextExplainer({ children }: { children: React.ReactNode }) {
  const [selectedText, setSelectedText] = useState('');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showPopover, setShowPopover] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const lastRequestTime = useRef(0);

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      const text = selection?.toString().trim();

      if (text && text.length > 3 && text.length <= 500) {
        const range = selection?.getRangeAt(0);
        const rect = range?.getBoundingClientRect();

        if (rect) {
          setSelectedText(text);
          setPosition({
            x: rect.left + rect.width / 2,
            y: rect.top - 10,
          });
          setShowPopover(true);
          setError('');
        }
      } else {
        setShowPopover(false);
        setExplanation('');
        setError('');
      }
    };

    document.addEventListener('mouseup', handleSelection);

    return () => {
      document.removeEventListener('mouseup', handleSelection);
    };
  }, []);

  const handleExplain = async () => {
    // Rate limiting: chỉ cho phép 1 request mỗi 3 giây
    const now = Date.now();
    if (now - lastRequestTime.current < 3000) {
      setError('Vui lòng đợi vài giây trước khi thử lại');
      return;
    }
    lastRequestTime.current = now;

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: selectedText }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        setError(data.error || 'Có lỗi xảy ra');
        setExplanation('');
      } else {
        setExplanation(data.explanation);
      }
    } catch (err) {
      setError('Không thể kết nối tới server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {children}
      {showPopover && (
        <div
          className="fixed z-50"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <Popover open={showPopover} onOpenChange={setShowPopover}>
            <PopoverTrigger asChild>
              <Button
                size="sm"
                variant="secondary"
                onClick={handleExplain}
                disabled={loading}
                className="shadow-lg"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {loading ? 'Đang xử lý...' : 'Giải thích'}
              </Button>
            </PopoverTrigger>
            {(explanation || error) && (
              <PopoverContent className="w-80">
                {loading ? (
                  <div className="flex items-center justify-center p-4">
                    <Spinner />
                  </div>
                ) : error ? (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                ) : (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Giải thích:</h4>
                    <p className="text-sm text-muted-foreground">{explanation}</p>
                  </div>
                )}
              </PopoverContent>
            )}
          </Popover>
        </div>
      )}
    </div>
  );
}