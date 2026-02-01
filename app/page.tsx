'use client';

import { useState } from 'react';
import DrawingCanvas from '@/components/DrawingCanvas';

interface GuessResult {
  guess: string;
  timestamp: number;
}

export default function Home() {
  const [guessResult, setGuessResult] = useState<GuessResult | null>(null);
  const [isGuessing, setIsGuessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<GuessResult[]>([]);

  const handleGuess = async (imageData: string) => {
    setIsGuessing(true);
    setError(null);
    setGuessResult(null);

    try {
      const response = await fetch('/api/guess', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageData }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '猜测失败');
      }

      const result = { guess: data.guess, timestamp: Date.now() };
      setGuessResult(result);
      setHistory(prev => [result, ...prev].slice(0, 10));
    } catch (err) {
      setError(err instanceof Error ? err.message : '发生错误');
    } finally {
      setIsGuessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🎨 AI 你画我猜</h1>
          <p className="text-gray-600">在画布上作画，AI 会猜测你画的是什么</p>
        </header>

        <main className="grid md:grid-cols-2 gap-8">
          <section className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">绘画区域</h2>
            <DrawingCanvas onGuess={handleGuess} isGuessing={isGuessing} />
          </section>

          <section className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">AI 猜测结果</h2>
              
              {isGuessing && (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                  <span className="ml-3 text-gray-600">AI 正在思考...</span>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                  <p className="text-sm mt-2">
                    请确保在 .env.local 文件中配置了 DOUBAO_API_KEY。获取地址：https://console.volcengine.com/ark/apiKey
                  </p>
                </div>
              )}

              {guessResult && !isGuessing && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-600 mb-1">AI 认为是：</p>
                  <p className="text-2xl font-bold text-green-800">{guessResult.guess}</p>
                </div>
              )}

              {!guessResult && !isGuessing && !error && (
                <p className="text-gray-500 text-center py-8">
                  画完后点击&quot;猜测&quot;按钮让 AI 猜猜看！
                </p>
              )}
            </div>

            {history.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">历史记录</h2>
                <ul className="space-y-2">
                  {history.map((item, index) => (
                    <li key={item.timestamp} className="flex items-center gap-2 text-gray-600">
                      <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs">
                        {index + 1}
                      </span>
                      {item.guess}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </main>

        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>使用 豆包 Doubao API 进行图像识别</p>
        </footer>
      </div>
    </div>
  );
}
