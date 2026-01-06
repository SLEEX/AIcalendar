import type { DailyContent } from './types';

export const generateContent = async (apiKey: string, date: string, theme: string, style: string): Promise<DailyContent> => {
  console.log(`Generating content for ${date} with theme: ${theme}, style: ${style}`);
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  if (!apiKey) {
    // For demo purposes, we allow empty key to return mock data, 
    // but in production this should throw.
    console.warn("No API Key provided, using mock data");
  }

  // Mock response
  // In real implementation, this would call the NanoBanana API
  
  return {
    date,
    imageUrl: `https://picsum.photos/seed/${date}/800/600`, 
    theme: theme || "Daily Inspiration",
    trivia: `On this day, ${date}, we celebrate the beauty of ${style}. Did you know that keeping a daily calendar improves mindfulness?`,
    isGenerated: true,
  };
};
