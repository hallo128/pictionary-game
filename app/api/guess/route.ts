import { NextRequest, NextResponse } from 'next/server';
import { callDoubaoVision } from '@/lib/doubao';

export async function POST(request: NextRequest) {
  try {
    const { imageData } = await request.json();

    if (!imageData) {
      return NextResponse.json(
        { error: '缺少图片数据' },
        { status: 400 }
      );
    }

    const apiKey = process.env.DOUBAO_API_KEY || '1095e19e-37e8-433f-8b96-6810e6ba4cd3';
    
    if (!apiKey) {
      return NextResponse.json(
        { error: '未配置 Doubao API Key' },
        { status: 500 }
      );
    }

    const guess = await callDoubaoVision(imageData, apiKey);
    
    return NextResponse.json({ guess });
  } catch (error) {
    console.error('猜测错误:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '猜测失败' },
      { status: 500 }
    );
  }
}
