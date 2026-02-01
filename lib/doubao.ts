export interface DoubaoResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
  usage?: {
    total_tokens: number;
  };
}

export async function callDoubaoVision(
  imageData: string,
  apiKey: string
): Promise<string> {
  // 豆包API支持base64图像格式
  const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'doubao-seed-1-8-251228',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: '请猜测用户画的是什么。用简洁的中文描述，1-3个词。比如："苹果"、"太阳"、"小猫"等。直接说出你看到的内容，不需要多余的话。'
            },
            {
              type: 'image_url',
              image_url: {
                url: imageData
              }
            }
          ]
        }
      ],
      max_tokens: 100,
      temperature: 0.7
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Doubao API 错误: ${response.status} - ${errorText}`);
  }

  const data: DoubaoResponse = await response.json();
  
  if (data.choices && data.choices.length > 0) {
    return data.choices[0].message.content.trim();
  }
  
  throw new Error('无法获取 AI 猜测结果');
}
