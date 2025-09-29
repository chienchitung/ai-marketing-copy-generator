import React, { useState } from 'react';
import { GeneratedCopy } from '../types';
import { ICONS } from '../constants';
import IconButton from './IconButton';
import { useTranslation } from '../hooks/useTranslation';

interface CopyResultsProps {
  results: GeneratedCopy[];
  isLoading: boolean;
  error: string | null;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

const ResultCard: React.FC<{
  item: GeneratedCopy;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}> = ({ item, isFavorite, onToggleFavorite }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.copy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 p-5 space-y-4 transition-all hover:shadow-lg">
      <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{item.copy}</p>
      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t('hashtags')}: <span className="font-normal text-indigo-500 dark:text-indigo-400">{item.hashtags}</span></p>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t('cta')}: <span className="font-normal">{item.cta}</span></p>
      </div>
      <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-200 dark:border-slate-700 -mx-5 px-5">
        <IconButton
          icon={copied ? <ICONS.Check className="w-5 h-5 text-green-500" /> : <ICONS.Copy className="w-5 h-5" />}
          onClick={handleCopy}
          tooltip={copied ? t('copied') : t('copyText')}
          aria-label={copied ? t('copied') : t('copyText')}
        />
        <IconButton
          icon={<ICONS.Star className={`w-5 h-5 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />}
          onClick={() => onToggleFavorite(item.id)}
          tooltip={isFavorite ? t('removeFromFavorites') : t('addToFavorites')}
          aria-label={isFavorite ? t('removeFromFavorites') : t('addToFavorites')}
        />
      </div>
    </div>
  );
};

const CopyResults: React.FC<CopyResultsProps> = ({ results, isLoading, error, favorites, onToggleFavorite }) => {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400">
        <ICONS.Loader className="w-10 h-10 animate-spin text-indigo-500 mb-4" />
        <p className="text-lg font-medium">{t('generatingBrilliantCopy')}</p>
        <p className="text-sm">{t('aiHardAtWork')}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full text-center">
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded-md">
            <p className="font-bold">{t('errorOccurred')}</p>
            <p>{error}</p>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 dark:text-slate-400 p-8 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
        <ICONS.Sparkles className="w-12 h-12 text-slate-400 dark:text-slate-500 mb-4" />
        <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-200">{t('readyToCreate')}</h3>
        <p className="mt-2 max-w-md">{t('formPrompt')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">{t('generatedCopy')}</h2>
      {results.map((item) => (
        <ResultCard 
          key={item.id} 
          item={item} 
          isFavorite={favorites.includes(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default CopyResults;
