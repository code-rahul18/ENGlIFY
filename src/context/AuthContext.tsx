import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { UserProfile, LearningGoal, CEFRLevel } from '../types';
import { userService } from '../services';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  addXp: (amount: number) => Promise<void>;
  updateGoal: (goal: Partial<LearningGoal>) => Promise<void>;
  checkInToday: () => Promise<void>;
  recordAssessmentCompletion: (params: {
    xpEarned: number;
    accuracyPercentage: number;
    studyMinutes: number;
    estimatedCefrLevel: CEFRLevel;
  }) => Promise<void>;
  resetProgress: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshProfile = useCallback(async () => {
    try {
      const profile = await userService.getUserProfile();
      setUser(profile);
    } catch (err) {
      console.error('Failed to load user profile:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const addXp = async (amount: number) => {
    const updated = await userService.addXp(amount);
    setUser(updated);
  };

  const updateGoal = async (goal: Partial<LearningGoal>) => {
    const updated = await userService.updateGoal(goal);
    setUser(updated);
  };

  const checkInToday = async () => {
    const updated = await userService.incrementStreak();
    setUser(updated);
  };

  const recordAssessmentCompletion = async (params: {
    xpEarned: number;
    accuracyPercentage: number;
    studyMinutes: number;
    estimatedCefrLevel: CEFRLevel;
  }) => {
    const updated = await userService.recordAssessmentCompletion(params);
    setUser(updated);
  };

  const resetProgress = async () => {
    const reset = await userService.resetProgress();
    setUser(reset);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        addXp,
        updateGoal,
        checkInToday,
        recordAssessmentCompletion,
        resetProgress,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
