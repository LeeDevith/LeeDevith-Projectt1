import { Volume2, VolumeX } from "lucide-react";
import { useState, useRef, useEffect } from "react";

// Declare YouTube IFrame API types
declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        options: {
          height: string;
          width: string;
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: () => void;
            onStateChange?: (event: { data: number }) => void;
          };
        }
      ) => YouTubePlayer;
      PlayerState: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

const SoundToggle = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const playerRef = useRef<YouTubePlayer | null>(null);

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName("script")[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    // Initialize player when API is ready
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("youtube-player", {
        height: "0",
        width: "0",
        videoId: "fcPeFAOdS30",
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: "fcPeFAOdS30",
          controls: 0,
          showinfo: 0,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: () => {
            setIsLoaded(true);
            console.log("YouTube player ready");
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.ENDED) {
              playerRef.current?.playVideo();
            }
          },
        },
      });
    };

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, []);

  const toggleSound = () => {
    if (!playerRef.current || !isLoaded) {
      console.log("Player not ready yet");
      return;
    }

    if (isMuted) {
      playerRef.current.unMute();
      playerRef.current.setVolume(50);
      playerRef.current.playVideo();
      console.log("Playing music");
    } else {
      playerRef.current.mute();
      playerRef.current.pauseVideo();
      console.log("Pausing music");
    }
    setIsMuted(!isMuted);
  };

  return (
    <>
      {/* Hidden YouTube player */}
      <div className="hidden">
        <div id="youtube-player"></div>
      </div>

      <button
        onClick={toggleSound}
        className={`fixed top-6 left-6 z-50 p-3 glass-card transition-all duration-300 ${
          !isMuted ? "ring-2 ring-neon-purple shadow-[0_0_20px_hsla(280,100%,65%,0.5)]" : "hover:bg-white/10"
        }`}
        aria-label={isMuted ? "Play music" : "Pause music"}
        title={isMuted ? "Click to play music" : "Click to pause music"}
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6 text-foreground" />
        ) : (
          <Volume2 className="w-6 h-6 text-neon-purple animate-pulse" />
        )}
      </button>
    </>
  );
};

export default SoundToggle;
