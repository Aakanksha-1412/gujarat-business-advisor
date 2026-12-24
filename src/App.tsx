import React, { useState, useRef } from 'react';
import { UserInputFormState, FeasibilityReport, Language, BusinessCategoryKey } from './types';
import { AiService } from './services/aiService';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { InputFormView } from './components/InputFormView';
import { LoadingAnalysis } from './components/LoadingAnalysis';
import { ResultsDashboardView } from './components/ResultsDashboardView';
import { CompareBusinessModal } from './components/CompareBusinessModal';
import { HowItWorksModal } from './components/HowItWorksModal';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'form' | 'loading' | 'results'>('home');
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [formData, setFormData] = useState<UserInputFormState>({
    district: 'Anand',
    taluka: 'Anand',
    village: 'Mogar',
    availableMarginCapital: 100000,
    businessCategory: 'dairy',
    language: 'en',
  });
  const [report, setReport] = useState<FeasibilityReport | null>(null);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const latestRequest = useRef(0);

  // Trigger analysis for a given form payload
  const handleRunAnalysis = async (input: UserInputFormState) => {
    const request = ++latestRequest.current;
    setFormData(input);
    setCurrentLanguage(input.language);
    setCurrentView('loading');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const generatedReport = await AiService.generateFeasibilityReport(input);
      if (request !== latestRequest.current) return; // a newer request has replaced this one
      setReport(generatedReport);
      setCurrentView('results');
    } catch (error) {
      console.error('Error in handleRunAnalysis:', error);
      setCurrentView('form');
    }
  };

  // Demo Trigger (Anand Dairy ₹1 Lakh)
  const handleTriggerDemo = () => {
    const demoPayload: UserInputFormState = {
      district: 'Anand',
      taluka: 'Anand',
      village: 'Mogar',
      availableMarginCapital: 100000,
      businessCategory: 'dairy',
      language: currentLanguage,
    };
    handleRunAnalysis(demoPayload);
  };

  // Switch category from Comparison Modal
  const handleSelectCategoryFromCompare = (category: string) => {
    const updatedForm: UserInputFormState = {
      ...formData,
      businessCategory: category as BusinessCategoryKey,
      // The old count was for a different business
      knownCompetitors: undefined,
    };
    handleRunAnalysis(updatedForm);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1A1A] font-sans selection:bg-[#F27D26] selection:text-white">
      {/* Primary Navigation Bar */}
      <Navbar
        currentLanguage={currentLanguage}
        onLanguageChange={(lang) => {
          if (lang === currentLanguage) return;
          const updatedForm = { ...formData, language: lang };
          setCurrentLanguage(lang);
          setFormData(updatedForm);
          // The report text is written in one language, so create it again
          if (currentView === 'results' || currentView === 'loading') handleRunAnalysis(updatedForm);
        }}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onTriggerDemo={handleTriggerDemo}
        onNavigateHome={() => setCurrentView('home')}
        activeView={currentView === 'loading' ? 'form' : currentView}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            currentLanguage={currentLanguage}
            onStartAnalysis={() => {
              setCurrentView('form');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onTriggerDemo={handleTriggerDemo}
            onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
            onOpenCompare={() => setIsCompareOpen(true)}
          />
        )}

        {currentView === 'form' && (
          <InputFormView
            currentLanguage={currentLanguage}
            initialValues={formData}
            onSubmit={handleRunAnalysis}
            onTriggerDemo={handleTriggerDemo}
          />
        )}

        {currentView === 'loading' && (
          <div className="py-12 px-4">
            <LoadingAnalysis currentLanguage={currentLanguage} />
          </div>
        )}

        {currentView === 'results' && report && (
          <ResultsDashboardView
            report={report}
            input={formData}
            currentLanguage={currentLanguage}
            onEditInputs={() => {
              setCurrentView('form');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenCompare={() => setIsCompareOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        currentLanguage={currentLanguage}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
        onTriggerDemo={handleTriggerDemo}
      />

      {/* Compare Modal */}
      <CompareBusinessModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        input={formData}
        currentLanguage={currentLanguage}
        onSelectCategory={handleSelectCategoryFromCompare}
      />

      {/* How It Works & Architecture Modal */}
      <HowItWorksModal
        isOpen={isHowItWorksOpen}
        onClose={() => setIsHowItWorksOpen(false)}
        currentLanguage={currentLanguage}
      />
    </div>
  );
}
