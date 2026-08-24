import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { audioEngine } from '../../lib/audio/audioEngine';

interface LandingHeroProps {
  onStartCheckIn: () => void;
  onLoginWithGoogle?: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onStartCheckIn,
  onLoginWithGoogle,
}) => {
  const { language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const animationFrameId = useRef<number | null>(null);
  const restartTimeoutId = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.style.opacity = '0';

    const handleCanPlay = () => {
      video.play().catch(() => {});
    };

    const fadeDuration = 0.5;

    const updateVideoFrame = () => {
      if (video && !video.paused && !video.ended && video.duration > 0) {
        const currentTime = video.currentTime;
        const duration = video.duration;

        let opacity = 1;

        if (currentTime < fadeDuration) {
          opacity = Math.max(0, Math.min(1, currentTime / fadeDuration));
        } else if (duration > 0 && currentTime >= duration - fadeDuration) {
          const remainingTime = Math.max(0, duration - currentTime);
          opacity = Math.max(0, Math.min(1, remainingTime / fadeDuration));
        }

        video.style.opacity = opacity.toString();
      }

      animationFrameId.current = requestAnimationFrame(updateVideoFrame);
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      video.pause();

      if (restartTimeoutId.current) {
        clearTimeout(restartTimeoutId.current);
      }

      restartTimeoutId.current = window.setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
      }, 100);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('ended', handleEnded);

    if (video.readyState >= 3) {
      video.play().catch(() => {});
    }

    animationFrameId.current = requestAnimationFrame(updateVideoFrame);

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('ended', handleEnded);

      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
      }
      if (restartTimeoutId.current !== null) {
        clearTimeout(restartTimeoutId.current);
      }
    };
  }, []);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioEngine.setMuted(nextMuted);

    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      videoRef.current.volume = 1.0;

      if (!nextMuted) {
        // 1. Amplify the video audio by 3.8x with Web Audio API for punchy 100% volume
        audioEngine.amplifyMediaElement(videoRef.current, 3.8);
        // 2. Start lively 432Hz/528Hz calming harmonic ambient music
        audioEngine.startAmbientSoundscape();

        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
      } else {
        audioEngine.stopAmbientSoundscape();
      }
    }
  };

  return (
    <>
      {/* Video Background Layer (z-0) - stretches completely from top (0px) to bottom */}
      <div className="video-wrapper absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none">
        <video
          ref={videoRef}
          src="https://res.cloudinary.com/tmwds8aa/video/upload/v1787293771/From_Klickpin.com-_Family_Dinner_Ideas_for_Everyday-pin-id-1078401073280984715.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          className="fullscreen-bg-video"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100vh',
            height: '100vw',
            objectFit: 'cover',
            transform: 'translate(-50%, -50%) rotate(-90deg)',
          }}
        />
      </div>

      {/* Lively Sound Controller (Floating at bottom-left, z-20) */}
      <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 z-20 flex items-center gap-2.5">
        <button
          type="button"
          id="video-mute-toggle"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video & ambient audio' : 'Mute sound'}
          aria-pressed={!isMuted}
          className="rounded-full p-3.5 sm:p-4 bg-black text-white hover:scale-105 transition-all cursor-pointer flex items-center gap-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] border border-stone-800 focus:outline-none focus:ring-2 focus:ring-black/40 group"
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-stone-300" aria-hidden="true" />
          ) : (
            <Volume2 className="w-5 h-5 text-emerald-400 animate-pulse" aria-hidden="true" />
          )}

          <span className="text-xs font-semibold tracking-wide pr-1 hidden sm:inline-block">
            {isMuted ? (
              <span>🔇 {language === 'hi' ? 'ध्वनि चालू करें (100%)' : 'Enable Sound (100%)'}</span>
            ) : (
              <span className="text-emerald-300 flex items-center gap-1.5">
                <span className="inline-flex gap-0.5 items-end h-3.5">
                  <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.8s_infinite_100ms] h-3" />
                  <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.8s_infinite_300ms] h-2" />
                  <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.8s_infinite_200ms] h-3.5" />
                  <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.8s_infinite_400ms] h-2.5" />
                </span>
                {language === 'hi' ? 'ध्वनि सक्रिय (100% लाउड)' : 'Sound: 100% Loud & Lively'}
              </span>
            )}
          </span>
        </button>
      </div>

      {/* Hero Content Section (z-10) */}
      <section
        className="relative z-10 flex flex-col items-center justify-center px-6 pb-40 text-center"
        style={{ paddingTop: 'calc(8rem - 75px)' }}
      >
        <h1
          id="hero-headline"
          className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal max-w-7xl text-[#000000] animate-fade-rise select-none"
          style={{ lineHeight: 0.95, letterSpacing: '-2.46px' }}
        >
          {language === 'hi' ? (
            <>
              तूफान आने से <span className="italic text-[#6F6F6F]">पहले</span>, हम{' '}
              <span className="italic text-[#6F6F6F]">खामोशी</span> को पहचानते हैं।
            </>
          ) : (
            <>
              Before <span className="italic text-[#6F6F6F]">the storm</span>, we notice{' '}
              <span className="italic text-[#6F6F6F]">the quiet</span>.
            </>
          )}
        </h1>

        <p
          id="hero-description"
          className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-[#6F6F6F] animate-fade-rise-delay"
        >
          {language === 'hi'
            ? 'एक निःशुल्क, हमेशा उपलब्ध AI साथी जो आपकी मानसिक स्थिति को समझता है, तनाव के शुरुआती संकेतों को पहचानता है, और कोमल, बिना किसी पूर्वाग्रह के राहत के उपाय पेश करता है — भारतीय हेल्पलाइन सिर्फ एक टैप दूर।'
            : "A free, always-on AI companion that checks in on how you're really doing, spots early signs of stress before they grow, and offers gentle, judgment-free ways to cope — with trusted Indian helplines only one tap away."}
        </p>

        {/* Action Buttons: Start Check-In & Google Sign-In */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 animate-fade-rise-delay-2 w-full max-w-md">
          <button
            type="button"
            id="hero-cta-button"
            onClick={onStartCheckIn}
            className="rounded-full px-10 py-4 sm:py-5 text-sm sm:text-base bg-black text-white hover:scale-[1.03] transition-transform cursor-pointer font-medium focus:outline-none focus:ring-2 focus:ring-black/20 shadow-lg flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>{language === 'hi' ? 'चेक-इन शुरू करें' : 'Start Check-In'}</span>
          </button>

          {onLoginWithGoogle && (
            <button
              type="button"
              id="hero-google-button"
              onClick={onLoginWithGoogle}
              className="rounded-full px-8 py-4 sm:py-5 text-sm sm:text-base bg-white/90 hover:bg-white text-stone-900 hover:scale-[1.03] transition-all cursor-pointer font-medium border border-stone-200/80 shadow-lg backdrop-blur-md flex items-center justify-center gap-2.5 w-full sm:w-auto"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{language === 'hi' ? 'Google से आगे बढ़ें' : 'Continue with Google'}</span>
            </button>
          )}
        </div>
      </section>
    </>
  );
};
