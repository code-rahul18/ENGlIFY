import { VoiceAccent, SpeechRecognitionResult } from '../../types';

export interface ISpeechService {
  isSynthesisSupported(): boolean;
  isRecognitionSupported(): boolean;
  speak(text: string, rate?: number, accent?: VoiceAccent): Promise<void>;
  stopSpeaking(): void;
  startListening(expectedKeywords?: string[]): Promise<SpeechRecognitionResult>;
  stopListening(): void;
}
