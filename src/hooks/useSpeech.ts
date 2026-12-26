import { useState, useCallback } from 'react';
import { audioSpeechService } from '../services';
import { VoiceAccent, SpeechRecognitionResult } from '../types';

export const useSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speechResult, setSpeechResult] = useState<SpeechRecognitionResult | null>(null);

  const speak = useCallback(async (text: string, rate = 1.0, accent: VoiceAccent = 'en-US') => {
    setIsSpeaking(true);
    try {
      await audioSpeechService.speak(text, rate, accent);
    } finally {
      setIsSpeaking(false);
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    audioSpeechService.stopSpeaking();
    setIsSpeaking(false);
  }, []);

  const listen = useCallback(async (expectedKeywords?: string[]): Promise<SpeechRecognitionResult> => {
    setIsListening(true);
    setSpeechResult(null);
    try {
      const result = await audioSpeechService.startListening(expectedKeywords);
      setSpeechResult(result);
      return result;
    } finally {
      setIsListening(false);
    }
  }, []);

  const stopListening = useCallback(() => {
    audioSpeechService.stopListening();
    setIsListening(false);
  }, []);

  return {
    isSpeaking,
    isListening,
    speechResult,
    speak,
    stopSpeaking,
    listen,
    stopListening,
    isSynthesisSupported: audioSpeechService.isSynthesisSupported(),
    isRecognitionSupported: audioSpeechService.isRecognitionSupported(),
  };
};
