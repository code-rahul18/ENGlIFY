import { ISpeechService } from '../interfaces/ISpeechService';
import { VoiceAccent, SpeechRecognitionResult } from '../../types';

export class WebSpeechService implements ISpeechService {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private recognitionInstance: any = null;

  public isSynthesisSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public isRecognitionSupported(): boolean {
    if (typeof window === 'undefined') return false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const win = window as any;
    return !!(win.SpeechRecognition || win.webkitSpeechRecognition);
  }

  public speak(text: string, rate = 1.0, accent: VoiceAccent = 'en-US'): Promise<void> {
    return new Promise((resolve) => {
      if (!this.isSynthesisSupported()) {
        console.warn('SpeechSynthesis is not supported in this browser.');
        resolve();
        return;
      }

      this.stopSpeaking();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = Math.max(0.5, Math.min(rate, 1.5));
      utterance.pitch = 1.0;
      utterance.lang = accent;

      // Select voice matching accent if available
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = voices.find((v) => v.lang.startsWith(accent) || v.lang.includes('en'));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => {
        resolve();
      };

      utterance.onerror = () => {
        resolve();
      };

      window.speechSynthesis.speak(utterance);
    });
  }

  public stopSpeaking(): void {
    if (this.isSynthesisSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  public startListening(expectedKeywords?: string[]): Promise<SpeechRecognitionResult> {
    return new Promise((resolve) => {
      if (!this.isRecognitionSupported()) {
        resolve({
          spokenText: '',
          confidence: 0,
          matchPercentage: 0,
          isMatch: false,
          feedback: 'Speech recognition is not supported in your browser. Please try Google Chrome or Edge.',
        });
        return;
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const win = window as any;
      const SpeechRecognitionClass = win.SpeechRecognition || win.webkitSpeechRecognition;
      const recognition = new SpeechRecognitionClass();

      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        const result = event.results[0][0];
        const spokenText = result.transcript.trim();
        const confidence = result.confidence || 0.85;

        // Calculate match if expected words were provided
        let matchPercentage = 100;
        let isMatch = true;

        if (expectedKeywords && expectedKeywords.length > 0) {
          const lowerSpoken = spokenText.toLowerCase();
          const matches = expectedKeywords.filter((k) => lowerSpoken.includes(k.toLowerCase()));
          matchPercentage = Math.round((matches.length / expectedKeywords.length) * 100);
          isMatch = matchPercentage >= 70;
        }

        resolve({
          spokenText,
          confidence,
          matchPercentage,
          isMatch,
          feedback: isMatch
            ? 'Great pronunciation! Clear and accurate.'
            : 'Close! Focus on the vowel and consonant clarity.',
        });
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        resolve({
          spokenText: '',
          confidence: 0,
          matchPercentage: 0,
          isMatch: false,
          feedback: `Audio error (${event.error}). Please check microphone permissions.`,
        });
      };

      this.recognitionInstance = recognition;
      recognition.start();
    });
  }

  public stopListening(): void {
    if (this.recognitionInstance) {
      this.recognitionInstance.stop();
      this.recognitionInstance = null;
    }
  }
}

export const speechService = new WebSpeechService();
