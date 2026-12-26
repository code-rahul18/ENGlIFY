import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { AdminProvider } from './context/AdminContext';
import { VocabularyProvider } from './context/VocabularyContext';
import { SmartWordProvider } from './context/SmartWordContext';
import { TensesProvider } from './context/TensesContext';
import { ModalsProvider } from './context/ModalsContext';
import { ConversionProvider } from './context/ConversionContext';
import { AssessmentProvider } from './context/AssessmentContext';

import { AppLayout } from './layouts/AppLayout';

// Retained Application Pages: Vocabulary & Reading
import VocabularyPage from './pages/VocabularyPage';
import { ReadingStoriesPage } from './pages/ReadingStoriesPage';
import { StoryReaderPage } from './pages/StoryReaderPage';

// Tenses Module Pages
import { TensesDashboardPage } from './pages/TensesDashboardPage';
import { TenseLearningPage } from './pages/TenseLearningPage';

// Modals Module Page
import { ModalsPage } from './pages/ModalsPage';

// Conversion & Conversation Studio Page
import { ConversionPage } from './pages/ConversionPage';

// Tongue Twisters & Stuck Words Practice Page
import { TongueTwistersPage } from './pages/TongueTwistersPage';

// Hinglish <-> English Translator & Sentence Checker Page
import { TranslatorPage } from './pages/TranslatorPage';

// Weekly Test & Progress Dashboard Page
import { WeeklyProgressPage } from './pages/WeeklyProgressPage';

// Admin Studio CMS Page
import { AdminPage } from './pages/AdminPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AdminProvider>
          <VocabularyProvider>
            <SmartWordProvider>
              <TensesProvider>
                <ModalsProvider>
                  <ConversionProvider>
                    <AssessmentProvider>
                      <BrowserRouter>
                        <Routes>
                          {/* Authenticated Application Shell */}
                          <Route element={<AppLayout />}>
                            <Route path="/vocabulary" element={<VocabularyPage />} />
                            <Route path="/reading" element={<ReadingStoriesPage />} />
                            <Route path="/reading/:storyId" element={<StoryReaderPage />} />
                            {/* Tenses Module */}
                            <Route path="/tenses" element={<TensesDashboardPage />} />
                            <Route path="/tenses/:tenseId" element={<TenseLearningPage />} />
                            {/* Modals Module */}
                            <Route path="/modals" element={<ModalsPage />} />
                            {/* Conversion / Conversations Studio Module */}
                            <Route path="/conversion" element={<ConversionPage />} />
                            <Route path="/conversations" element={<ConversionPage />} />
                            {/* Tongue Twisters & Stuck Words Module */}
                            <Route path="/tongue-twisters" element={<TongueTwistersPage />} />
                            {/* Hinglish <-> English Translator & Sentence Checker */}
                            <Route path="/translator" element={<TranslatorPage />} />
                            {/* Weekly Test & Progress Dashboard */}
                            <Route path="/progress" element={<WeeklyProgressPage />} />
                            <Route path="/weekly-test" element={<WeeklyProgressPage />} />
                            {/* Admin Studio CMS */}
                            <Route path="/admin" element={<AdminPage />} />
                          </Route>

                          {/* Root and Catch-all Fallback */}
                          <Route path="/" element={<Navigate to="/vocabulary" replace />} />
                          <Route path="*" element={<Navigate to="/vocabulary" replace />} />
                        </Routes>
                      </BrowserRouter>
                    </AssessmentProvider>
                  </ConversionProvider>
                </ModalsProvider>
              </TensesProvider>
            </SmartWordProvider>
          </VocabularyProvider>
        </AdminProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
