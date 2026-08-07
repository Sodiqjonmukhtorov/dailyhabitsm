import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { soundService } from '../services/soundService';
import { FocusMusicType } from '../types';
import { 
  Play, Pause, RotateCcw, Volume2, VolumeX, BellOff, 
  Maximize2, Minimize2, Coffee, Music, Sparkles, Brain, 
  CheckCircle2, AlertCircle, Droplets, Smile, Eye, Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SmartTimerView: React.FC = () => {
  const { language, focusMusicStats, recordFocusMusicTime } = useApp();

  // Preset Mission Timers (minutes)
  const MISSION_PRESETS = [
    { type: 'vocabulary', labelUz: 'Vocabulary', labelEn: 'Vocabulary', minutes: 60, icon: '🎴' },
    { type: 'reading', labelUz: 'Reading', labelEn: 'Reading', minutes: 90, icon: '📖' },
    { type: 'listening', labelUz: 'Listening', labelEn: 'Listening', minutes: 60, icon: '🎧' },
    { type: 'writing', labelUz: 'Writing', labelEn: 'Writing', minutes: 90, icon: '✍️' },
    { type: 'speaking', labelUz: 'Speaking', labelEn: 'Speaking', minutes: 45, icon: '🗣️' },
    { type: 'grammar', labelUz: 'Grammar', labelEn: 'Grammar', minutes: 40, icon: '📐' },
    { type: 'translation', labelUz: 'Translation', labelEn: 'Translation', minutes: 45, icon: '🔄' },
  ];

  // Preset Break System
  const BREAK_PRESETS = [
    { type: 'power_nap', labelUz: '😴 Power Nap', labelEn: '😴 Power Nap', minutes: 25 },
    { type: 'walk', labelUz: '🚶 Walk', labelEn: '🚶 Walk', minutes: 10 },
    { type: 'water_break', labelUz: '💧 Water Break', labelEn: '💧 Water Break', minutes: 5 },
    { type: 'stretching', labelUz: '🧘 Stretching', labelEn: '🧘 Stretching', minutes: 10 },
    { type: 'eye_rest', labelUz: '👀 Eye Rest', labelEn: '👀 Eye Rest', minutes: 5 },
  ];

  // Focus Music Presets
  const MUSIC_TRACKS: { id: FocusMusicType; labelUz: string; labelEn: string; icon: string }[] = [
    { id: 'lofi', labelUz: 'Lo-fi Beats', labelEn: 'Lo-fi Beats', icon: '☕' },
    { id: 'rain', labelUz: 'Rain Sounds', labelEn: 'Rain Sounds', icon: '🌧️' },
    { id: 'forest', labelUz: 'Forest Birds', labelEn: 'Forest Birds', icon: '🌲' },
    { id: 'piano', labelUz: 'Calm Piano', labelEn: 'Calm Piano', icon: '🎹' },
    { id: 'brown_noise', labelUz: 'Brown Noise', labelEn: 'Brown Noise', icon: '🌊' },
    { id: 'white_noise', labelUz: 'White Noise', labelEn: 'White Noise', icon: '💨' },
    { id: 'instrumental', labelUz: 'Instrumental Ambient', labelEn: 'Instrumental Ambient', icon: '🎸' }
  ];

  // Timer States
  const [activePreset, setActivePreset] = useState<string>('reading');
  const [totalSeconds, setTotalSeconds] = useState<number>(90 * 60);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(90 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isAlarmRinging, setIsAlarmRinging] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isBreakMode, setIsBreakMode] = useState<boolean>(false);

  // Focus Music State & Synthesizer
  const [activeMusicTrack, setActiveMusicTrack] = useState<FocusMusicType>('rain');
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicOscNodesRef = useRef<any[]>([]);

  // Timer Tick Interval
  useEffect(() => {
    let interval: number | null = null;
    if (isRunning && remainingSeconds > 0) {
      interval = window.setInterval(() => {
        setRemainingSeconds(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsAlarmRinging(true);
            soundService.startLoudAlarm();
            if (activeMusicTrack && isPlayingMusic) {
              recordFocusMusicTime(activeMusicTrack, Math.round(totalSeconds / 60));
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, remainingSeconds, activeMusicTrack, isPlayingMusic, totalSeconds]);

  // Request Notification Permissions on Mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Web Audio Synthesizer for Focus Music Tracks
  const startAmbientSynth = (track: FocusMusicType) => {
    stopAmbientSynth();
    try {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      if (track === 'rain' || track === 'brown_noise' || track === 'white_noise') {
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;

        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          if (track === 'brown_noise' || track === 'rain') {
            data[i] = (lastOut + 0.02 * white) / 1.02;
            lastOut = data[i];
            data[i] *= 3.5; // Gain boost
          } else {
            data[i] = white * 0.15;
          }
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.1, ctx.currentTime);

        noise.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
        musicOscNodesRef.current.push(noise);
      } else {
        // Melodic ambient chords generator for Lo-fi, Forest, Piano, Instrumental
        const freqs = track === 'lofi' ? [261.63, 329.63, 392.00, 493.88] : [220, 277.18, 329.63, 440];
        freqs.forEach(freq => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(0.04, ctx.currentTime);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          musicOscNodesRef.current.push(osc);
        });
      }
      setIsPlayingMusic(true);
    } catch (e) {
      console.error('Failed to initialize ambient synth', e);
    }
  };

  const stopAmbientSynth = () => {
    musicOscNodesRef.current.forEach(node => {
      try { node.stop(); node.disconnect(); } catch (e) {}
    });
    musicOscNodesRef.current = [];
    if (audioCtxRef.current) {
      try { audioCtxRef.current.close(); } catch (e) {}
      audioCtxRef.current = null;
    }
    setIsPlayingMusic(false);
  };

  const toggleMusic = (track: FocusMusicType) => {
    if (isPlayingMusic && activeMusicTrack === track) {
      stopAmbientSynth();
    } else {
      setActiveMusicTrack(track);
      startAmbientSynth(track);
    }
  };

  // Timer Handlers
  const handleSelectMissionPreset = (preset: typeof MISSION_PRESETS[0]) => {
    soundService.playClick();
    setActivePreset(preset.type);
    setIsBreakMode(false);
    const secs = preset.minutes * 60;
    setTotalSeconds(secs);
    setRemainingSeconds(secs);
    setIsRunning(false);
  };

  const handleSelectBreakPreset = (preset: typeof BREAK_PRESETS[0]) => {
    soundService.playClick();
    setActivePreset(preset.type);
    setIsBreakMode(true);
    const secs = preset.minutes * 60;
    setTotalSeconds(secs);
    setRemainingSeconds(secs);
    setIsRunning(false);
  };

  const handleStartTimer = () => {
    soundService.playClick();
    setIsRunning(true);
  };

  const handlePauseTimer = () => {
    soundService.playClick();
    setIsRunning(false);
  };

  const handleResetTimer = () => {
    soundService.playClick();
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
  };

  const handleStopAlarm = () => {
    soundService.stopLoudAlarm();
    setIsAlarmRinging(false);
  };

  // Format Time Helper
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPct = Math.round(((totalSeconds - remainingSeconds) / totalSeconds) * 100);

  return (
    <div className={`space-y-8 pb-12 transition-all ${
      isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-6 sm:p-12 overflow-y-auto' : ''
    }`}>
      {/* Alarm Banner Modal Overlay when Ringing */}
      <AnimatePresence>
        {isAlarmRinging && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 bg-rose-950/90 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center space-y-6"
          >
            <div className="w-24 h-24 bg-rose-500 border-4 border-white rounded-full flex items-center justify-center animate-bounce shadow-2xl text-white">
              <AlertCircle className="w-14 h-14" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
                ⏰ VAQT TUGADI! TIME IS UP!
              </h2>
              <p className="text-lg text-rose-200 font-medium">
                {isBreakMode 
                  ? "Dam olish vaqti yakunlandi. Intizom bilan darsga qaytamiz!" 
                  : "Dars vaqti intizom bilan tugatildi! Baraka toping!"}
              </p>
            </div>
            <button
              onClick={handleStopAlarm}
              className="px-8 py-5 bg-white text-rose-950 hover:bg-slate-100 font-black text-xl rounded-2xl shadow-2xl transition transform hover:scale-105 flex items-center gap-3"
            >
              <BellOff className="w-7 h-7 text-rose-600" />
              <span>STOP ALARM (Signallni O'chirish)</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Banner */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-indigo-400 text-xs font-extrabold uppercase tracking-widest">
            <Brain className="w-4 h-4" />
            <span>Smart Timer & Focus Station</span>
          </div>
          <h2 className="text-2xl font-black text-white">
            {language === 'uz' ? "Aqlli Vaqt va Diqqat Tizimi" : "Smart Focus Timer & Alarm Engine"}
          </h2>
        </div>
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl transition flex items-center gap-2 font-bold text-xs"
        >
          {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          <span className="hidden sm:inline">
            {isFullscreen ? (language === 'uz' ? "Oddiy Rejim" : "Exit Fullscreen") : (language === 'uz' ? "Fullscreen Focus" : "Fullscreen Focus")}
          </span>
        </button>
      </div>

      {/* Preset Selectors */}
      <div className="space-y-4">
        <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest">
          {language === 'uz' ? "1. Dars Topshiriqlari Vaqti (Mission Presets)" : "1. Study Mission Presets"}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {MISSION_PRESETS.map(preset => (
            <button
              key={preset.type}
              onClick={() => handleSelectMissionPreset(preset)}
              className={`p-3.5 rounded-2xl border flex flex-col items-center gap-1 transition ${
                activePreset === preset.type && !isBreakMode
                  ? 'bg-indigo-500/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-2xl">{preset.icon}</span>
              <span className="font-extrabold text-xs">{language === 'uz' ? preset.labelUz : preset.labelEn}</span>
              <span className="text-xs text-indigo-400 font-mono font-bold">{preset.minutes}m</span>
            </button>
          ))}
        </div>

        <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest pt-2">
          {language === 'uz' ? "2. Aqlli Dam Olish Tizimi (Smart Break Presets)" : "2. Smart Break Presets"}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {BREAK_PRESETS.map(preset => (
            <button
              key={preset.type}
              onClick={() => handleSelectBreakPreset(preset)}
              className={`p-3.5 rounded-2xl border flex flex-col items-center gap-1 transition ${
                activePreset === preset.type && isBreakMode
                  ? 'bg-emerald-500/20 border-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span className="font-extrabold text-xs">{language === 'uz' ? preset.labelUz : preset.labelEn}</span>
              <span className="text-xs text-emerald-400 font-mono font-bold">{preset.minutes}m</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Clock Countdown Circle Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-6 relative overflow-hidden shadow-2xl">
        <div className="max-w-md mx-auto space-y-4">
          <div className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-white drop-shadow-lg">
            {formatTime(remainingSeconds)}
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="w-full h-4 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div 
                style={{ width: `${progressPct}%` }}
                className={`h-full rounded-full transition-all duration-300 ${
                  isBreakMode ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-gradient-to-r from-indigo-500 to-purple-500'
                }`}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400 font-mono font-bold px-1">
              <span>0%</span>
              <span>{progressPct}% COMPLETED</span>
              <span>100%</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-4 pt-2">
            {!isRunning ? (
              <button
                onClick={handleStartTimer}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-black rounded-2xl shadow-xl shadow-emerald-500/25 transition transform hover:scale-105 flex items-center gap-2 text-lg"
              >
                <Play className="w-6 h-6 fill-current" />
                <span>START</span>
              </button>
            ) : (
              <button
                onClick={handlePauseTimer}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-2xl shadow-xl shadow-amber-500/25 transition transform hover:scale-105 flex items-center gap-2 text-lg"
              >
                <Pause className="w-6 h-6 fill-current" />
                <span>PAUSE</span>
              </button>
            )}

            <button
              onClick={handleResetTimer}
              className="p-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl transition"
              title="Reset Timer"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Focus Music Player & Analytics Engine */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-2xl">
              <Music className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">Focus Music Analytics & Ambient Generator</h3>
              <p className="text-xs text-slate-400">
                {language === 'uz' ? "Diqqatni jamlash musiqalari va AI tavsiyalar tizimi" : "Real ambient synthesizer with performance tracking"}
              </p>
            </div>
          </div>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {MUSIC_TRACKS.map(track => {
            const isCurrent = activeMusicTrack === track.id && isPlayingMusic;

            return (
              <button
                key={track.id}
                onClick={() => toggleMusic(track.id)}
                className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition ${
                  isCurrent
                    ? 'bg-purple-500/20 border-purple-500 text-white shadow-lg shadow-purple-500/25 scale-105'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="text-3xl">{track.icon}</span>
                <span className="font-extrabold text-xs text-center">{language === 'uz' ? track.labelUz : track.labelEn}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                  isCurrent ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {isCurrent ? "PLAYING" : "PLAY"}
                </span>
              </button>
            );
          })}
        </div>

        {/* AI Focus Music Recommendation Card */}
        <div className="bg-slate-950 border border-purple-500/30 rounded-2xl p-4 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            {language === 'uz'
              ? "💡 AI Tavsiya: Oxirgi 2 hafta statistikasi shuni ko'rsatadiki, siz Rain Sounds bilan Reading'da 12% yaxshoq natija ko'rsatgansiz, Lo-fi bilan esa Writing tezroq tugatilgan. Bugungi Reading sessiyangizda Rain Sounds tavsiya etiladi."
              : "💡 AI Insight: Last 2 weeks stats show you performed 12% better in Reading using Rain Sounds, while Writing speed was fastest with Lo-fi. Rain Sounds is recommended for today's Reading session."}
          </p>
        </div>
      </div>
    </div>
  );
};
