
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Subject } from './types.ts';
import { SUBJECTS, MUSIC_URL } from './constants.ts';
import WelcomeScreen from './WelcomeScreen.tsx';
import HomeScreen from './HomeScreen.tsx';
import SubjectScreen from './SubjectScreen.tsx';
import ProfileScreen from './ProfileScreen.tsx';
import GameCenterScreen from './GameCenterScreen.tsx';
import SpeedQuizGame from './SpeedQuizGame.tsx';
import SettingsModal from './SettingsModal.tsx';
import SettingsButton from './SettingsButton.tsx';

type Screen = 'welcome' | 'home' | 'subject' | 'profile' | 'gameCenter' | 'game';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedGameSubject, setSelectedGameSubject] = useState<Subject | null>(null);
  const [totalStars, setTotalStars] = useState(125);
  const [userName, setUserName] = useState('Bạn');
  
  const [showSettings, setShowSettings] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);
  const [musicVolume, setMusicVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // This useEffect now manages an already-initialized audio element.
  useEffect(() => {
    // It only runs if audioRef.current exists.
    if (audioRef.current) {
      audioRef.current.volume = musicVolume;
      if (isMusicPlaying) {
        // This will attempt to play music if the user toggles it on in settings.
        audioRef.current.play().catch(error => console.log("Audio play might require user interaction.", error));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isMusicPlaying, musicVolume]);


  const handleStart = useCallback((name: string) => {
    // Initialize audio on the first user interaction.
    if (!audioRef.current) {
      audioRef.current = new Audio(MUSIC_URL);
      audioRef.current.loop = true;
    }
    
    // Set volume and play, now that we have user permission.
    audioRef.current.volume = musicVolume;
    if (isMusicPlaying) {
      audioRef.current.play().catch(error => console.error("Audio playback failed on start:", error));
    }
    
    setUserName(name);
    setCurrentScreen('home');
  }, [isMusicPlaying, musicVolume]);

  const handleSelectSubject = useCallback((subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentScreen('subject');
  }, []);
  
  const handleGoToGameCenter = useCallback(() => {
    setCurrentScreen('gameCenter');
  }, []);

  const handleSelectGame = useCallback((subject: Subject) => {
    setSelectedGameSubject(subject);
    setCurrentScreen('game');
  }, []);

  const handleGoHome = useCallback(() => {
    setSelectedSubject(null);
    setSelectedGameSubject(null);
    setCurrentScreen('home');
  }, []);
  
  const handleViewProfile = useCallback(() => {
    setCurrentScreen('profile');
  }, []);

  const addStars = useCallback((stars: number) => {
    setTotalStars(prev => prev + stars);
  }, []);

  const handleOpenSettings = useCallback(() => setShowSettings(true), []);
  const handleCloseSettings = useCallback(() => setShowSettings(false), []);
  const handleToggleMusic = useCallback(() => setIsMusicPlaying(prev => !prev), []);
  const handleVolumeChange = useCallback((newVolume: number) => setMusicVolume(newVolume), []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} onOpenSettings={handleOpenSettings} />;
      case 'home':
        return (
          <HomeScreen
            userName={userName}
            stars={totalStars}
            subjects={SUBJECTS}
            onSelectSubject={handleSelectSubject}
            onViewProfile={handleViewProfile}
            onGoToGameCenter={handleGoToGameCenter}
          />
        );
      case 'subject':
        if (selectedSubject) {
          return <SubjectScreen subject={selectedSubject} onGoHome={handleGoHome} onAddStars={addStars} />;
        }
        return null;
      case 'profile':
        return <ProfileScreen onGoHome={handleGoHome} stars={totalStars} />;
      case 'gameCenter':
        return <GameCenterScreen subjects={SUBJECTS} onGoHome={handleGoHome} onSelectGame={handleSelectGame} />;
      case 'game':
        if (selectedGameSubject) {
          return <SpeedQuizGame subject={selectedGameSubject} onGoBack={() => setCurrentScreen('gameCenter')} onAddStars={addStars} />;
        }
        return null;
      default:
        return <WelcomeScreen onStart={handleStart} onOpenSettings={handleOpenSettings} />;
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen font-sans text-gray-800">
      <div className="container mx-auto max-w-4xl p-4 relative">
        {renderScreen()}

        {currentScreen !== 'welcome' && currentScreen !== 'game' && (
            <SettingsButton onClick={handleOpenSettings} />
        )}

        <SettingsModal
          isOpen={showSettings}
          onClose={handleCloseSettings}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
          musicVolume={musicVolume}
          onVolumeChange={handleVolumeChange}
        />
      </div>
    </div>
  );
};

export default App;
