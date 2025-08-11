import React, { useRef, useCallback } from "react";

export type NotificationType =
  | "success"
  | "warning"
  | "error"
  | "info"
  | "betting-signal"
  | "currency-update"
  | "game-event"
  | "achievement";

interface NotificationSounds {
  [key: string]: string;
}

// Base64 encoded notification sounds (short beeps)
const NOTIFICATION_SOUNDS: NotificationSounds = {
  success:
    "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEahzGQ0fPOgSoPJm7C7+OZXA0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OmgUgwLUarm7blgGgU2jdXzzn0vByZ2wu/jmVwODlSq5e+zYBoGPJPY88p9KwUme8rx3I4+CRZiturqpVUNCkeh4PK8YRuGMoXM8dOFSAsnccLu45hcDg9Uq+fvsV0YCDyS2fPJfSoHJnfE8N2OQgkUYLPq6qVVDQpGn+Dyu2AahTGOz/LUgk0NJm7B7uOYXA4PVKvn7rJdGAc9k9nzyX0qByZ3xPDdjkIJFGCz6uqlVQ0KRp/g8rxgGoUyjc/y1IFNDSduwO7kmF0ODlaq5++yXRkHPJPZ88p9KgUme8Tw3Y5CCBZ",

  warning:
    "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEahzGQ0fPOgSoPJm7C7+OZXA0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OmgUgwLUarm7blgGgU2jdXzzn0vByZ2wu/jmVwODlSq5e+zYBoGPJPY88p9KwUme8rx3I4+CRZiturqpVUNCkeh4PK8YRuGMo",

  error:
    "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEahzGQ0fPOgSoPJm7C7+OZXA0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OmgUgwLUarm7blgGgU2jdXzzn0vByZ2wu/jmVwODlSq5e+zYBoGPJPY88p9KwUme8rx3I4+CRZiturqpVUNCkeh4PK8YRuGM",

  info: "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEahzGQ0fPOgSoPJm7C7+OZXA0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OmgUgwLUarm7blgGgU2jdXzzn0vByZ2wu/jmVwODlSq5e+zYBoGPJPY88p9KwUme8rx3I4+CRZiturqpVUNCkeh4PK8YRuGMoXM8dOFSAsnccLu45hcDg9Uq+fvsV0YCDyS2fPJfSoHJnfE8N2OQgkUYLPq6qVVDQpGn+Dyu2AahTGOz/LUgk0NJm7B7uOYXA4PVKvn7rJdGAc9k9nzyX0qByZ3xPDdjkIJFGCz6uqlVQ0KRp/g8rxgGoUyjc/y1IFNDSduwO7kmF0ODlaq5++yXRkHPJPZ88p9Kg",

  "betting-signal":
    "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEahzGQ0fPOgSoPJm7C7+OZXA0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OmgUgwLUarm7blgGgU2jdXzzn0vByZ2wu/jmVwODlSq5e+zYBoGPJPY88p9KwUme8rx3I4+CRZiturqpVUNCkeh4PK8YRuGMoXM8dOFSAsnccLu45hcDg9Uq+fvsV0YCDyS2fPJfSoHJnfE8N2OQgkUYLPq6qVVDQpGn+Dyu2AahTGOz/LUgk0NJm7B7uOYXA4PVKvn7rJdGAc9k9nzyX0qByZ3xPDdjkIJFGCz6uqlVQ0KRp/g8rxgGoUyjc/y1IFNDSduwO7kmF0ODlaq5++yXRkHPJPZ88p9KgUme8Tw3Y5CCRZiturqpVUNCkeh4PK8YRqFMo3P8tSBTQ0mbsDu5JhdDg5Wqufvsl0ZBz2T2fPKfSoFJnvE8N2OQgkWYrbq6qVVDQpHoeDyvGEahTKNz/LUgU0NJ27A7uSYXQ4OVqrn77JdGQc9k9nzyn0qBSZ7xPDdjkIJFmG26uqlVQ0KR6Hg8rxhGoUyjc/y1IFNDSZuwO7kmF0ODlaq5++yXRkHPZPZ88p9KgUme8Tw3Y5CCRZhturqpVUNCkeh4PK8YRqFMo3P8tSBTQ0nbsDu5JhdDg5Wqufvsl0ZBz2T2fPKfSoFJnvE8N2OQgkWYbbq6qVVDQpHoeDyvGEahTGNz/LUgU0NJm7A7uSYXQ4OVqrn77JdGQc9k9nzyn0qBSZ7xPDdjkIJFmG26uqlVQ0KR6Hg8rxhGoUxjc/y1IFNDSZuwO7kmF0ODlaq5++yXRkHPZPZ88p9KgUme8Tw3Y5CCRZhturqpVUNCkeh4PK8YRqFMY3P8tSBTQ0mbsDu5JhdDg5Wqufvsl0ZBz2T2fPKfSoFJnvE8N2OQgkWYbbq6qVVDQpHoeDyvGEahTGNz/LUgU0NJm7A7uSYXQ4OVqrn77JdGQc9k9nzyn0qBSZ7xPDdjkIJFmG26uqlVQ0KR6Hg8rxhGoUxjc/y1IFNDSZuwO7kmF0ODlaq5++yXRkHPZPZ88p9Kg",

  "currency-update":
    "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEahzGQ0fPOgSoPJm7C7+OZXA0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OmgUgwLUarm7blgGgU2jdXzzn0vByZ2wu/jmVwODlSq5e+zYBoGPJPY88p9KwUme8rx3I4+CRZiturqpVUNCkeh4PK8YRuGMoXM8dOFSAsnccLu45hcDg9Uq+fvsV0YCDyS2fPJfSoHJnfE8N2OQgkUYLPq6qVVDQpGn+Dyu2AahTGOz/LUgk0NJm7B7uOYXA4PVKvn7rJdGAc9k9nzyX0qByZ3xPDdjkIJFGCz6uqlVQ0KRp/g8rxgGoUyjc/y1IFNDSduwO7kmF0ODlaq5++yXRkHPJPZ88p9Kg",

  "game-event":
    "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEahzGQ0fPOgSoPJm7C7+OZXA0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OmgUgwLUarm7blgGgU2jdXzzn0vByZ2wu/jmVwODlSq5e+zYBoGPJPY88p9KwUme8rx3I4+CRZiturqpVUNCkeh4PK8YRuGMoXM8dOFSAsnccLu45hcDg9Uq+fvsV0YCDyS2fPJfSoHJnfE8N2OQgkUYLPq6qVVDQpGn+Dyu2AahTGOz/LUgk0NJm7B7uOYXA4PVKvn7rJdGAc9k9nzyX0qByZ3xPDdjkIJFGCz6uqlVQ0KRp/g8rxgGoUyjc/y1IFNDSduwO7kmF0ODlaq5++yXRkHPJPZ88p9Kg",

  achievement:
    "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEahzGQ0fPOgSoPJm7C7+OZXA0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OmgUgwLUarm7blgGgU2jdXzzn0vByZ2wu/jmVwODlSq5e+zYBoGPJPY88p9KwUme8rx3I4+CRZiturqpVUNCkeh4PK8YRuGMoXM8dOFSAsnccLu45hcDg9Uq+fvsV0YCDyS2fPJfSoHJnfE8N2OQgkUYLPq6qVVDQpGn+Dyu2AahTGOz/LUgk0NJm7B7uOYXA4PVKvn7rJdGAc9k9nzyX0qByZ3xPDdjkIJFGCz6uqlVQ0KRp/g8rxgGoUyjc/y1IFNDSduwO7kmF0ODlaq5++yXRkHPJPZ88p9KgUme8Tw3Y5CCRZiturqpVUNCkeh4PK8YRqFMo3P8tSBTQ0mbsDu5JhdDg5Wqufvsl0ZBz2T2fPKfSoFJnvE8N2OQgkWYrbq6qVVDQpHoeDyvGEahTKNz/LUgU0NJ27A7uSYXQ4OVqrn77JdGQc9k9nzyn0qBSZ7xPDdjkIJFmG26uqlVQ0KR6Hg8rxhGoUyjc/y1IFNDSZuwO7kmF0ODlaq5++yXRkHPZPZ88p9KgUme8Tw3Y5CCRZhturqpVUNCkeh4PK8YRqFMo3P8tSBTQ0nbsDu5JhdDg5Wqufvsl0ZBz2T2fPKfSoFJnvE8N2OQgkWYbbq6qVVDQpHoeDyvGEahTGNz/LUgU0NJm7A7uSYXQ4OVqrn77JdGQc9k9nzyn0qBSZ7xPDdjkIJFmG26uqlVQ0KR6Hg8rxhGoUxjc/y1IFNDSZuwO7kmF0ODlaq5++yXRkHPZPZ88p9KgUme8Tw3Y5CCRZhturqpVUNCkeh4PK8YRqFMY3P8tSBTQ0mbsDu5JhdDg5Wqufvsl0ZBz2T2fPKfSoFJnvE8N2OQgkWYbbq6qVVDQpHoeDyvGEahTGNz/LUgU0NJm7A7uSYXQ4OVqrn77JdGQc9k9nzyn0qBSZ7xPDdjkIJFmG26uqlVQ0KR6Hg8rxhGoUxjc/y1IFNDSZuwO7kmF0ODlaq5++yXRkHPZPZ88p9Kg",
};

export const useNotificationSound = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const isEnabledRef = useRef(true);

  // Initialize Web Audio API
  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
      gainNodeRef.current = audioContextRef.current.createGain();
      gainNodeRef.current.connect(audioContextRef.current.destination);
      gainNodeRef.current.gain.value = 0.3; // Set volume to 30%
    }
  }, []);

  // Play notification sound
  const playSound = useCallback(
    async (type: NotificationType = "info", volume: number = 0.3) => {
      if (!isEnabledRef.current) return;

      try {
        initAudioContext();

        if (!audioContextRef.current || !gainNodeRef.current) return;

        // Resume audio context if suspended (required by browsers)
        if (audioContextRef.current.state === "suspended") {
          await audioContextRef.current.resume();
        }

        // Get the sound data
        const soundData = NOTIFICATION_SOUNDS[type] || NOTIFICATION_SOUNDS.info;

        // Decode base64 to array buffer
        const binaryString = atob(soundData.split(",")[1]);
        const arrayBuffer = new ArrayBuffer(binaryString.length);
        const uint8Array = new Uint8Array(arrayBuffer);

        for (let i = 0; i < binaryString.length; i++) {
          uint8Array[i] = binaryString.charCodeAt(i);
        }

        // Decode audio data
        const audioBuffer =
          await audioContextRef.current.decodeAudioData(arrayBuffer);

        // Create audio source
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBuffer;

        // Set volume
        gainNodeRef.current.gain.value = Math.min(1, Math.max(0, volume));

        // Connect and play
        source.connect(gainNodeRef.current);
        source.start();
      } catch (error) {
        console.warn("Failed to play notification sound:", error);
        // Fallback to system beep
        try {
          const oscillator = audioContextRef.current!.createOscillator();
          const gainNode = audioContextRef.current!.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(audioContextRef.current!.destination);

          oscillator.frequency.value =
            type === "error" ? 300 : type === "warning" ? 500 : 800;
          gainNode.gain.value = volume * 0.1;

          oscillator.start();
          oscillator.stop(audioContextRef.current!.currentTime + 0.2);
        } catch (fallbackError) {
          console.warn("Fallback sound also failed:", fallbackError);
        }
      }
    },
    [initAudioContext],
  );

  // Enable/disable sounds
  const toggleSound = useCallback((enabled: boolean) => {
    isEnabledRef.current = enabled;
    localStorage.setItem("notification-sounds-enabled", enabled.toString());
  }, []);

  // Get current sound state
  const isSoundEnabled = useCallback(() => {
    const stored = localStorage.getItem("notification-sounds-enabled");
    return stored !== null ? stored === "true" : true;
  }, []);

  // Load saved settings
  React.useEffect(() => {
    const enabled = isSoundEnabled();
    isEnabledRef.current = enabled;
  }, [isSoundEnabled]);

  // Specific sound functions for different events
  const playBettingSignal = useCallback(
    () => playSound("betting-signal", 0.5),
    [playSound],
  );
  const playCurrencyUpdate = useCallback(
    () => playSound("currency-update", 0.2),
    [playSound],
  );
  const playGameEvent = useCallback(
    () => playSound("game-event", 0.3),
    [playSound],
  );
  const playSuccess = useCallback(() => playSound("success", 0.4), [playSound]);
  const playWarning = useCallback(() => playSound("warning", 0.4), [playSound]);
  const playError = useCallback(() => playSound("error", 0.5), [playSound]);
  const playAchievement = useCallback(
    () => playSound("achievement", 0.6),
    [playSound],
  );

  return {
    playSound,
    playBettingSignal,
    playCurrencyUpdate,
    playGameEvent,
    playSuccess,
    playWarning,
    playError,
    playAchievement,
    toggleSound,
    isSoundEnabled: isSoundEnabled(),
    setEnabled: toggleSound,
  };
};
