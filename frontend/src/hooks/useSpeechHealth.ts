import { useRef, useState } from "react";

interface SpeechHealthReturn {
  speechScore: number;
  signalBars: number;
  recordLatency: (latency: number) => void;
  recordRecognitionDelay: (delay: number) => void;
  recordFinalizationDelay: (delay: number) => void;
  recordError: () => void;
  evaluateHealth: () => void;
}

export const useSpeechHealth = (): SpeechHealthReturn => {
  const latencyRef = useRef<number[]>([]);
  const delayRef = useRef<number[]>([]);
  const finalDelayRef = useRef<number[]>([]);
  const errorCountRef = useRef(0);

  const [speechScore, setSpeechScore] = useState(100);
  const [signalBars, setSignalBars] = useState(5);

  const average = (arr: number[]) =>
    arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

  const normalizeLatency = (latency: number) => {
    if (latency < 100) return 100;
    if (latency < 200) return 80;
    if (latency < 400) return 60;
    if (latency < 700) return 40;
    return 20;
  };

  const normalizeDelay = (delay: number) => {
    if (delay < 300) return 100;
    if (delay < 600) return 80;
    if (delay < 1000) return 60;
    if (delay < 2000) return 40;
    return 20;
  };

  const recordLatency = (latency: number) => {
    latencyRef.current.push(latency);
    if (latencyRef.current.length > 5) latencyRef.current.shift();
  };

  const recordRecognitionDelay = (delay: number) => {
    delayRef.current.push(delay);
    if (delayRef.current.length > 10) delayRef.current.shift();
  };

  const recordFinalizationDelay = (delay: number) => {
    finalDelayRef.current.push(delay);
    if (finalDelayRef.current.length > 10) finalDelayRef.current.shift();
  };

  const recordError = () => {
    errorCountRef.current += 1;
  };

  const evaluateHealth = () => {
    const latencyScore = normalizeLatency(average(latencyRef.current));
    const recognitionScore = normalizeDelay(average(delayRef.current));
    const finalScore = normalizeDelay(average(finalDelayRef.current));
    const errorPenalty = Math.max(0, 100 - errorCountRef.current * 10);

    const score =
      latencyScore * 0.4 +
      recognitionScore * 0.3 +
      finalScore * 0.15 +
      errorPenalty * 0.15;

    setSpeechScore(score);

    if (score >= 85) setSignalBars(5);
    else if (score >= 70) setSignalBars(4);
    else if (score >= 50) setSignalBars(3);
    else if (score >= 30) setSignalBars(2);
    else setSignalBars(1);
  };

  return {
    speechScore,
    signalBars,
    recordLatency,
    recordRecognitionDelay,
    recordFinalizationDelay,
    recordError,
    evaluateHealth,
  };
};
