export interface DailyContent {
  date: string; // YYYY-MM-DD
  imageUrl: string;
  theme: string;
  trivia: string;
  isGenerated: boolean;
}

export interface UserSettings {
  apiKey: string;
  futureThemes: Record<string, string>; // date -> theme
  defaultStyle: string;
}
