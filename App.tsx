import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import CopyGeneratorForm from './components/CopyGeneratorForm';
import CopyResults from './components/CopyResults';
import HistoryPanel from './components/HistoryPanel';
import { CopyRequest, GeneratedCopy, HistoryItem } from './types';
import { generateMarketingCopy } from './services/geminiService';
import { useTranslation } from './hooks/useTranslation';

const App: React.FC = () => {
    const { language, t } = useTranslation();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [results, setResults] = useState<GeneratedCopy[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [history, setHistory] = useState<HistoryItem[]>(() => {
        try {
            const savedHistory = localStorage.getItem('copyHistory');
            return savedHistory ? JSON.parse(savedHistory) : [];
        } catch {
            return [];
        }
    });
    const [favorites, setFavorites] = useState<string[]>(() => {
        try {
            const savedFavorites = localStorage.getItem('copyFavorites');
            return savedFavorites ? JSON.parse(savedFavorites) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('copyHistory', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        localStorage.setItem('copyFavorites', JSON.stringify(favorites));
    }, [favorites]);

    const handleGenerateCopy = async (request: Omit<CopyRequest, 'language'>) => {
        setIsLoading(true);
        setError(null);
        setResults([]);
        try {
            const fullRequest: CopyRequest = { ...request, language };
            const generatedResults = await generateMarketingCopy(fullRequest);
            setResults(generatedResults);
            
            const newHistoryItem: HistoryItem = {
                id: crypto.randomUUID(),
                request: fullRequest,
                results: generatedResults,
                timestamp: new Date().toLocaleString(),
            };
            setHistory(prev => [newHistoryItem, ...prev]);

        } catch (e: any) {
            setError(e.message || 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleToggleFavorite = useCallback((id: string) => {
        setFavorites(prev => 
            prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
        );
    }, []);

    const handleViewHistory = (item: HistoryItem) => {
        setResults(item.results);
        // Optionally, you could also repopulate the form here
        // setFormState(item.request);
    };

    const handleDeleteHistory = (id: string) => {
        setHistory(prev => prev.filter(item => item.id !== id));
    };

    const handleRemoveFavorite = (id: string) => {
        handleToggleFavorite(id);
    };
    
    const getFavoriteCopies = (): GeneratedCopy[] => {
        const allCopies = history.flatMap(h => h.results);
        return allCopies.filter(copy => favorites.includes(copy.id));
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
            <Header />
            <main className="max-w-screen-2xl mx-auto p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Panel: Form */}
                    <div className="lg:col-span-4 xl:col-span-3">
                        <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                             <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">{t('inputDetails')}</h2>
                            <CopyGeneratorForm onSubmit={handleGenerateCopy} isLoading={isLoading} />
                        </div>
                    </div>
                    
                    {/* Middle Panel: Results */}
                    <div className="lg:col-span-5 xl:col-span-6">
                        <CopyResults 
                            results={results} 
                            isLoading={isLoading} 
                            error={error}
                            favorites={favorites}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    </div>
                    
                    {/* Right Panel: History & Favorites */}
                    <div className="lg:col-span-3">
                        <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 h-full">
                           <HistoryPanel 
                                history={history} 
                                favorites={getFavoriteCopies()}
                                onViewHistory={handleViewHistory}
                                onDeleteHistory={handleDeleteHistory}
                                onRemoveFavorite={handleRemoveFavorite}
                           />
                        </div>
                    </div>
                    
                </div>
            </main>
        </div>
    );
};

export default App;
