import { useRef, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

interface SpeechRecognitionResult {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionApi {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionResult) => void) | null;
  onend: (() => void) | null;
  onerror: ((event?: { error?: string }) => void) | null;
}

declare global {
  interface Window {
    webkitSpeechRecognition?: new () => SpeechRecognitionApi;
    SpeechRecognition?: new () => SpeechRecognitionApi;
  }
}

interface VoiceInputProps {
  language: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  unsupportedMessage: string;
  listeningLabel: string;
}

export default function VoiceInput({ language, label, value, onChange, unsupportedMessage, listeningLabel }: VoiceInputProps) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const recognitionRef = useRef<SpeechRecognitionApi | null>(null);
  const Recognition = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : undefined;

  const toggleListening = () => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    if (!Recognition) {
      setError(unsupportedMessage);
      return;
    }

    const recognition = new Recognition();
    recognitionRef.current = recognition;
    recognition.lang = language === 'en' ? 'en-IN' : `${language}-IN`;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onChange(value ? `${value} ${transcript}` : transcript);
    };
    recognition.onerror = (event) => {
      setError(event?.error === 'not-allowed' ? 'Microphone permission was denied. You can type instead.' : unsupportedMessage);
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    setError('');
    setListening(true);
    recognition.start();
  };

  return (
    <div className="space-y-2">
      <button type="button" onClick={toggleListening} className="btn-secondary min-h-12 w-full sm:w-auto" aria-label={listening ? listeningLabel : label}>
        {listening ? <MicOff className="h-5 w-5 text-red-500" /> : <Mic className="h-5 w-5" />}
        {listening ? listeningLabel : label}
      </button>
      {error && <p className="text-sm text-amber-700" role="status">{error}</p>}
    </div>
  );
}