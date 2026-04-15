import { useState, useRef, useCallback, useEffect } from "react";
import { VOICE_COMMANDS } from "@/utils/voiceCommands";
import { useSpeechHealth } from "@/hooks/useSpeechHealth";

interface UseSpeechRecognitionReturn {
  isListening: boolean;
  isActivated: boolean;
  interimText: string;
  finalTranscript: string;
  clearTranscript: () => void;
  startListening: () => void;
  stopListening: () => void;
  toggleActivation: () => void;
  hasPermission: boolean | null;
  requestPermission: () => Promise<boolean>;
  speechScore: number;
  signalBars: number;
}

const ACTIVATION_WORD = "start now";
const DEACTIVATION_WORD = "stop now";

function processVoiceCommands(text: string): string {
  let output = text;

  for (const cmd of VOICE_COMMANDS) {
    const regex = new RegExp(`\\b${cmd.say}\\b`, "gi");
    output = output.replace(regex, cmd.insert);
  }

  // Remove space before punctuation
  output = output.replace(/\s+([.,?!])/g, "$1");

  return output;
}

export const useSpeechRecognition = (): UseSpeechRecognitionReturn => {
  const [isListening, setIsListening] = useState(false);
  const [isActivated, setIsActivated] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [finalTranscript, setFinalTranscript] = useState("");
  const clearTranscript = useCallback(() => {
    setFinalTranscript("");
  }, []);
  const recognitionRef = useRef<any>(null);
  const isActiveRef = useRef(false);
  const isActivatedRef = useRef(false);
  const speechStartRef = useRef<number>(0);

  const {
    speechScore,
    signalBars,
    recordLatency,
    recordRecognitionDelay,
    recordFinalizationDelay,
    recordError,
    evaluateHealth,
  } = useSpeechHealth();

  const requestPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setHasPermission(true);
      return true;
    } catch {
      setHasPermission(false);
      return false;
    }
  }, []);

  const activateTranscription = useCallback(() => {
    isActivatedRef.current = true;
    setIsActivated(true);
  }, []);

  const deactivateTranscription = useCallback(() => {
    isActivatedRef.current = false;
    setIsActivated(false);
    setInterimText("");
  }, []);

  const createRecognition = useCallback(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return null;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onspeechstart = () => {
      speechStartRef.current = performance.now();
    };

    recognition.onresult = (event: any) => {
      const now = performance.now();
      const result = event.results[event.results.length - 1];
      const transcript = result[0].transcript;
      const lower = transcript.toLowerCase().trim();
      const isFinal = result.isFinal;

      if (!isActivatedRef.current && isFinal && lower === ACTIVATION_WORD) {
        activateTranscription();
        return;
      }

      if (isActivatedRef.current && isFinal && lower === DEACTIVATION_WORD) {
        deactivateTranscription();
        return;
      }

      // Only transcribe when activated
      if (isActivatedRef.current) {
        if (!isFinal) {
          if (speechStartRef.current > 0) {
            const delay = now - speechStartRef.current;
            recordRecognitionDelay(delay);
          }
          setInterimText(transcript);
        } else {
          const finalDelay = performance.now() - speechStartRef.current;
          recordFinalizationDelay(finalDelay);

          const processed = processVoiceCommands(transcript.trim());
          setInterimText("");

          setFinalTranscript((prev) =>
            prev ? prev + " " + processed : processed,
          );
        }
      }
    };

    recognition.onerror = (event: any) => {
      recordError();

      if (event.error !== "no-speech" && event.error !== "aborted") {
        console.error("Speech recognition error:", event.error);
      }
    };

    recognition.onend = () => {
      if (!isActiveRef.current) {
        setIsListening(false);
        setInterimText("");
        return;
      }

      setTimeout(() => {
        try {
          recognition.start();
        } catch {
          recordError();
        }
      }, 1000);
    };

    return recognition;
  }, [activateTranscription, deactivateTranscription]);

  const startListening = useCallback(async () => {
    if (!recognitionRef.current) {
      recognitionRef.current = createRecognition();
    }
    if (recognitionRef.current) {
      isActiveRef.current = true;
      try {
        const measureLatency = async () => {
          const start = performance.now();
          await fetch("/api/ping", { cache: "no-store" });
          const latency = performance.now() - start;
          recordLatency(latency);
        };

        await measureLatency();
        try {
          recognitionRef.current.start();
          setIsListening(true);
        } catch {
          // ignore if already started
        }
      } catch {}
    }
  }, [createRecognition]);

  const stopListening = useCallback(() => {
    isActiveRef.current = false;
    isActivatedRef.current = false;
    setIsActivated(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    setIsListening(false);
    setInterimText("");
  }, []);

  const toggleActivation = useCallback(() => {
    if (isActivatedRef.current) {
      deactivateTranscription();
    } else {
      activateTranscription();
    }
  }, [activateTranscription, deactivateTranscription]);

  useEffect(() => {
    return () => {
      isActiveRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  useEffect(() => {
    if (!isListening) return;

    const interval = setInterval(async () => {
      try {
        const start = performance.now();
        await fetch("/api/ping", { cache: "no-store" });
        const latency = performance.now() - start;
        recordLatency(latency);
      } catch {
        recordError();
      }

      evaluateHealth();
    }, 3000);

    return () => clearInterval(interval);
  }, [isListening]);

  return {
    isListening,
    isActivated,
    interimText,
    finalTranscript,
    clearTranscript,
    startListening,
    stopListening,
    toggleActivation,
    hasPermission,
    requestPermission,
    speechScore,
    signalBars,
  };
};
