
/**
 * Accessibility utility for Fast & Furious Chat Zone.
 * Handles Text-to-Speech (TTS) interactions using the Web Speech API.
 */

import { AccessibilitySettings } from "../types";

let synth: SpeechSynthesis | null = null;
if (typeof window !== 'undefined') {
  synth = window.speechSynthesis;
}

export const speak = (text: string, settings: AccessibilitySettings) => {
  if (!settings.enabled || !synth) return;

  // Cancel any currently playing speech to avoid overlap/queue buildup
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Get available voices
  const voices = synth.getVoices();
  
  // Attempt to find a voice matching the gender preference
  // Note: Browser voice naming is inconsistent. We look for keywords.
  let selectedVoice = null;

  if (settings.gender === 'female') {
    selectedVoice = voices.find(v => 
      v.name.includes('Female') || 
      v.name.includes('Zira') || 
      v.name.includes('Google US English') ||
      v.name.includes('Samantha')
    );
    // If no specific female voice found, default is usually okay, or set pitch higher
    utterance.pitch = 1.2;
    utterance.rate = 1.05;
  } else {
    selectedVoice = voices.find(v => 
      v.name.includes('Male') || 
      v.name.includes('David') || 
      v.name.includes('Daniel')
    );
    // Lower pitch for male effect if generic
    utterance.pitch = 0.9; 
    utterance.rate = 1.0;
  }

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  utterance.volume = 1; // 0 to 1
  synth.speak(utterance);
};

// Simple helper to load voices immediately (browsers often load them async)
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
}
