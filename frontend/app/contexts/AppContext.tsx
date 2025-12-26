import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfile {
  name: string;
  kwaiAccount: string;
  membershipLevel: string;
  isActive: boolean;
  avatar?: string;
}

interface AppSettings {
  notifications: {
    enabled: boolean;
    updates: boolean;
    tips: boolean;
    important: boolean;
  };
  appearance: {
    fontSize: 'small' | 'medium' | 'large';
    animations: boolean;
  };
  language: string;
}

interface AppContextType {
  userProfile: UserProfile;
  appSettings: AppSettings;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  updateAppSettings: (settings: Partial<AppSettings>) => void;
  motivationalMessage: string;
  isFirstLaunch: boolean;
  setFirstLaunchComplete: () => void;
}

const defaultProfile: UserProfile = {
  name: 'عضو جديد',
  kwaiAccount: '',
  membershipLevel: 'عضو',
  isActive: true,
};

const defaultSettings: AppSettings = {
  notifications: {
    enabled: true,
    updates: true,
    tips: true,
    important: true,
  },
  appearance: {
    fontSize: 'medium',
    animations: true,
  },
  language: 'ar',
};

const motivationalMessages = [
  '🌟 النجاح يبدأ بالاجتهاد والصبر',
  '💪 اليوم هو فرصة جديدة للتميز',
  '🚀 طموحك هو بداية النجاح',
  '⭐ كن دائماً في المقدمة',
  '🏆 العمل الجاد يصنع الفرق',
  '✨ التزامك هو مفتاح نجاحك',
  '🎯 حدد هدفك واسعى لتحقيقه',
  '💎 أنت جزء من عائلة متميزة',
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile>(defaultProfile);
  const [appSettings, setAppSettings] = useState<AppSettings>(defaultSettings);
  const [isFirstLaunch, setIsFirstLaunch] = useState(true);
  const [motivationalMessage, setMotivationalMessage] = useState('');

  useEffect(() => {
    loadAppData();
    setDailyMessage();
  }, []);

  const loadAppData = async () => {
    try {
      const profile = await AsyncStorage.getItem('user_profile');
      const settings = await AsyncStorage.getItem('app_settings');
      const firstLaunch = await AsyncStorage.getItem('first_launch');

      if (profile) setUserProfile(JSON.parse(profile));
      if (settings) setAppSettings(JSON.parse(settings));
      if (firstLaunch === 'false') setIsFirstLaunch(false);
    } catch (error) {
      console.log('Error loading app data:', error);
    }
  };

  const setDailyMessage = () => {
    const today = new Date().getDate();
    const message = motivationalMessages[today % motivationalMessages.length];
    setMotivationalMessage(message);
  };

  const updateUserProfile = async (profile: Partial<UserProfile>) => {
    const newProfile = { ...userProfile, ...profile };
    setUserProfile(newProfile);
    try {
      await AsyncStorage.setItem('user_profile', JSON.stringify(newProfile));
    } catch (error) {
      console.log('Error saving profile:', error);
    }
  };

  const updateAppSettings = async (settings: Partial<AppSettings>) => {
    const newSettings = { 
      ...appSettings, 
      ...settings,
      notifications: { ...appSettings.notifications, ...settings.notifications },
      appearance: { ...appSettings.appearance, ...settings.appearance },
    };
    setAppSettings(newSettings);
    try {
      await AsyncStorage.setItem('app_settings', JSON.stringify(newSettings));
    } catch (error) {
      console.log('Error saving settings:', error);
    }
  };

  const setFirstLaunchComplete = async () => {
    setIsFirstLaunch(false);
    try {
      await AsyncStorage.setItem('first_launch', 'false');
    } catch (error) {
      console.log('Error saving first launch:', error);
    }
  };

  return (
    <AppContext.Provider
      value={{
        userProfile,
        appSettings,
        updateUserProfile,
        updateAppSettings,
        motivationalMessage,
        isFirstLaunch,
        setFirstLaunchComplete,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}