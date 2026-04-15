import { createContext, useContext, ReactNode, useEffect } from "react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";

interface SpeechRecognitionContextType {
  isListening: boolean;
  isActivated: boolean;
  hasPermission: boolean | null;
  speechScore: number;
  signalBars: number;
  interimText: string;
  finalTranscript: string;
  clearTranscript: () => void;
  startListening: () => void;
  stopListening: () => void;
  toggleActivation: () => void;
  requestPermission: () => Promise<boolean>;
}

const SpeechRecognitionContext =
  createContext<SpeechRecognitionContextType | null>(null);

export const SpeechRecognitionProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const speech = useSpeechRecognition();

  return (
    <SpeechRecognitionContext.Provider value={speech}>
      {children}
    </SpeechRecognitionContext.Provider>
  );
};

export const useSpeechRecognitionContext = () => {
  const context = useContext(SpeechRecognitionContext);

  if (!context) {
    throw new Error(
      "useSpeechRecognitionContext must be used inside SpeechRecognitionProvider",
    );
  }

  return context;
};
