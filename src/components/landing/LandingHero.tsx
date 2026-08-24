import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface LandingHeroProps {
  onStartCheckIn: () => void;
  onLoginWithGoogle?: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onStartCheckIn,
  onLoginWithGoogle,
}) => {
  const { language, t } = useLanguage();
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
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const renderHeadline = () => {
    switch (language) {
      case 'hi':
        return (
          <>
            तूफान आने से <span className="italic opacity-70">पहले</span>, हम{' '}
            <span className="italic opacity-70">खामोशी</span> को पहचानते हैं।
          </>
        );
      case 'ta':
        return (
          <>
            புயல் வீசுவதற்கு <span className="italic opacity-70">முன்</span>, நாம்{' '}
            <span className="italic opacity-70">அமைதியைக்</span> கவனிக்கிறோம்.
          </>
        );
      case 'bn':
        return (
          <>
            ঝড়ের <span className="italic opacity-70">আগে</span>, আমরা{' '}
            <span className="italic opacity-70">নীরবতাকে</span> উপলব্ধি করি।
          </>
        );
      case 'te':
        return (
          <>
            తుఫాను రాకముందే <span className="italic opacity-70">ముందు</span>, మేము{' '}
            <span className="italic opacity-70">నిశ్శబ్దాన్ని</span> గమనిస్తాము.
          </>
        );
      case 'mr':
        return (
          <>
            वादळापूर्वी <span className="italic opacity-70">आधी</span>, आम्ही{' '}
            <span className="italic opacity-70">शांतता</span> ओळखतो.
          </>
        );
      case 'gu':
        return (
          <>
            તોફાન આવે તે <span className="italic opacity-70">પહેલાં</span>, અમે{' '}
            <span className="italic opacity-70">શાંતિને</span> ઓળખીએ છીએ.
          </>
        );
      case 'kn':
        return (
          <>
            ಬಿರುಗಾಳಿ ಬರುವ <span className="italic opacity-70">ಮುನ್ನ</span>, ನಾವು{' '}
            <span className="italic opacity-70">ಮೌನವನ್ನು</span> ಗಮನಿಸುತ್ತೇವೆ.
          </>
        );
      default:
        return (
          <>
            Before <span className="italic opacity-70">the storm</span>, we notice{' '}
            <span className="italic opacity-70">the quiet</span>.
          </>
        );
    }
  };

  const renderDescription = () => {
    switch (language) {
      case 'hi':
        return 'एक निःशुल्क, हमेशा उपलब्ध AI साथी जो आपकी मानसिक स्थिति को समझता है, तनाव के शुरुआती संकेतों को पहचानता है, और कोमल, बिना किसी पूर्वाग्रह के राहत के उपाय पेश करता है — भारतीय हेल्पलाइन सिर्फ एक टैप दूर।';
      case 'ta':
        return 'இந்திய இளைஞர்களுக்கான 24×7 இலவச மனநல AI தோழன் — மன அழுத்தம் அதிகரிக்கும் முன்பே அதை கண்டறிந்து எளிய பயிற்சிகளை வழங்குகிறது.';
      case 'bn':
        return 'একটি সর্বদা বিনামূল্যে উপলব্ধ AI সঙ্গী যা আপনার মানসিক অবস্থা বোঝে এবং মানসিক চাপ কমাতে সাহায্য করে — ভারতীয় হেল্পলাইন এক ট্যাপে উপলব্ধ।';
      case 'te':
        return 'మీ మానసిక స్థితిని అర్థం చేసుకునే 24×7 ఉచిత AI మిత్రుడు — ఒత్తిడిని ముందే గుర్తించి ఉపशమన పద్ధతులను అందిస్తుంది.';
      case 'mr':
        return 'तुमची मानसिक स्थिती समजून घेणारा २४×७ विनामूल्य AI मित्र — तणाव वाढण्यापूर्वीच ओळखतो आणि मनाला शांत करतो.';
      case 'gu':
        return 'તમારી માનસિક સ્થિતિને સમજતો 24×7 મફત AI સાથી — તણાવના પ્રારંભિક સંકેતોને ઓળખીને મનને શાંતિ આપે છે.';
      case 'kn':
        return 'ನಿಮ್ಮ ಮನಸ್ಥಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ 24×7 ಉಚಿತ AI ಮಿತ್ರ — ಒತ್ತಡವನ್ನು ಮುಂಚಿತವಾಗಿಯೇ ಗುರುತಿಸಿ ಶಾಂತಿ ನೀಡುತ್ತದೆ.';
      default:
        return "A free, always-on AI companion that checks in on how you're really doing, spots early signs of stress before they grow, and offers gentle, judgment-free ways to cope — with trusted Indian helplines only one tap away.";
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

      {/* Mute / Unmute Button (Sibling of video, z-20) */}
      <button
        type="button"
        id="video-mute-toggle"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        aria-pressed={!isMuted}
        className="absolute bottom-8 left-8 z-20 rounded-full p-3 bg-[#000000] text-white text-sm transition-transform hover:scale-[1.03] cursor-pointer flex items-center justify-center shadow-lg focus:outline-none focus:ring-2 focus:ring-black/20"
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Volume2 className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      {/* Hero Content Section (z-10) */}
      <section
        className="relative z-10 flex flex-col items-center justify-center px-6 pb-40 text-center pointer-events-auto"
        style={{ paddingTop: 'calc(8rem - 75px)' }}
      >
        <h1
          id="hero-headline"
          className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal max-w-7xl animate-fade-rise select-none text-white mix-blend-difference"
          style={{
            lineHeight: 0.95,
            letterSpacing: '-2.46px',
            mixBlendMode: 'difference',
            color: '#ffffff',
          }}
        >
          {renderHeadline()}
        </h1>

        <p
          id="hero-description"
          className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay text-white mix-blend-difference opacity-90"
          style={{
            mixBlendMode: 'difference',
            color: '#ffffff',
          }}
        >
          {renderDescription()}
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
            <span>{t('nav_start_checkin')}</span>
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
              <span>{t('landing_cta_google')}</span>
            </button>
          )}
        </div>
      </section>
    </>
  );
};
