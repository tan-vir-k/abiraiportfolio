import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Project } from '../types';

interface VideoCardProps {
  item: Project;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  onVisible: () => void;
  onHidden: () => void;
}

// 1. The Video Brain
const VideoCard: React.FC<VideoCardProps> = ({ item, isActive, onHover, onLeave, onVisible, onHidden }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const isHoverable = window.matchMedia('(hover: hover)').matches;
  
  const [isLoaded, setIsLoaded] = useState(false);

  const videoIdMatch = item.videoUrl.match(/embed\/([^?]+)/);
  const videoId = videoIdMatch ? videoIdMatch[1] : null;
  const realThumbnail = videoId ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg` : item.thumbnailUrl;

  // ADDED: &playsinline=1 to prevent mobile browsers from blocking playback
  const safeVideoUrl = item.videoUrl.replace('autoplay=1', 'autoplay=0') + "&enablejsapi=1&playsinline=1";

  const sendCommand = useCallback((func: string, args: any[] = []) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: func, args: args }),
        '*'
      );
    }
  }, []);

  // FIXED: The "Double-Tap" Command System
  useEffect(() => {
    let timer1: ReturnType<typeof setTimeout>;
    let timer2: ReturnType<typeof setTimeout>;

    if (isActive && isLoaded) {
      sendCommand('unMute');
      sendCommand('seekTo', [0, true]);
      sendCommand('playVideo');

      // Failsafe: Ping YouTube again 0.5s and 1.5s later in case its internal JS was slow to wake up
      timer1 = setTimeout(() => sendCommand('playVideo'), 500);
      timer2 = setTimeout(() => sendCommand('playVideo'), 1500);

    } else if (!isActive && isLoaded) {
      sendCommand('pauseVideo');
      sendCommand('mute');
    }

    return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
    };
  }, [isActive, isLoaded, sendCommand]);

  useEffect(() => {
    if (isHoverable) return; 

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
              onVisible();
          } else {
              onHidden();
          }
        });
      },
      { threshold: 0.6 } 
    );

    const element = document.getElementById(`video-container-${item.id}`);
    if (element) observer.observe(element);
    
    return () => {
        if (element) observer.unobserve(element);
    };
  }, [isHoverable, onVisible, onHidden, item.id]);

  // ADDED: onClick manual failsafe
  const handleManualTap = () => {
    if (isLoaded) {
       sendCommand('unMute');
       sendCommand('playVideo');
    }
  };

  return (
    <div 
        id={`video-container-${item.id}`}
        className="relative aspect-[9/16] group bg-zinc-900 rounded-sm overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:z-10 hover:shadow-lg hover:shadow-[#38bdf8]/20 cursor-pointer"
        onMouseEnter={() => { if (isHoverable) onHover(); }}
        onMouseLeave={() => { if (isHoverable) onLeave(); }}
        onClick={handleManualTap}
    >
        <iframe 
            ref={iframeRef}
            src={safeVideoUrl}
            title={item.title || "AI Video Feed"}
            className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
        ></iframe>

        <div className={`absolute inset-0 z-10 bg-black transition-opacity duration-500 pointer-events-none flex items-center justify-center ${isActive && isLoaded ? 'opacity-0' : 'opacity-100'}`}>
            <img 
                src={realThumbnail} 
                alt="Video Cover" 
                className="w-full h-full object-cover opacity-60" 
            />
            
            <div className="absolute w-14 h-14 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.2)]">
               {isActive && !isLoaded ? (
                   <div className="w-5 h-5 border-2 border-white/20 border-t-[#38bdf8] rounded-full animate-spin"></div>
               ) : (
                   <div className="w-0 h-0 border-t-[7px] border-t-transparent border-l-[12px] border-l-white border-b-[7px] border-b-transparent ml-1"></div>
               )}
            </div>
        </div>
        
        <div className="absolute inset-0 pointer-events-none z-20 transition-all duration-500 
            shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] 
            group-hover:shadow-[inset_0_0_60px_rgba(56,189,248,0.6)]" 
        />
    </div>
  );
};

// 2. The Main Gallery Director
interface Props {
  items: Project[];
}

export const VerticalGallery: React.FC<Props> = ({ items }) => {
  const [shuffledItems, setShuffledItems] = useState<Project[]>([]);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const unlockAudio = () => setHasInteracted(true);
    window.addEventListener('click', unlockAudio, { once: true });
    window.addEventListener('touchstart', unlockAudio, { once: true });
    window.addEventListener('mousemove', unlockAudio, { once: true });
    window.addEventListener('scroll', unlockAudio, { once: true });
    
    return () => {
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('mousemove', unlockAudio);
      window.removeEventListener('scroll', unlockAudio);
    };
  }, []);

  useEffect(() => {
    const handleScrollKillSwitch = () => {
      if (window.scrollY < window.innerHeight * 0.5) {
        setActiveVideoId(null);
      }
    };
    window.addEventListener('scroll', handleScrollKillSwitch, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollKillSwitch);
  }, []);

  useEffect(() => {
    setShuffledItems(items);
  }, [items]);

  return (
    <section className="py-24 w-full bg-black min-h-screen relative">
      
      {!hasInteracted && (
         <div className="absolute top-4 left-0 w-full text-center py-2 text-[10px] tracking-[0.2em] text-[#38bdf8]/60 uppercase animate-pulse z-50">
           Interact to activate video engine
         </div>
      )}

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {shuffledItems.map((item, index) => {
                const uniqueId = `${item.id}-${index}`;
                return (
                  <VideoCard 
                      key={uniqueId} 
                      item={item} 
                      isActive={hasInteracted && activeVideoId === uniqueId}
                      
                      onHover={() => setActiveVideoId(uniqueId)}
                      onLeave={() => setActiveVideoId(null)}
                      
                      onVisible={() => setActiveVideoId(uniqueId)}
                      onHidden={() => {
                          setActiveVideoId(prev => prev === uniqueId ? null : prev);
                      }}
                  />
                );
            })}
        </div>
      </div>
    </section>
  );
};