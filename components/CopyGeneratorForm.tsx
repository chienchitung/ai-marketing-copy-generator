import React, { useState } from 'react';
import { CopyRequest, CopyStyle, CopyPurpose } from '../types';
import { STYLE_OPTIONS, PURPOSE_OPTIONS, ICONS } from '../constants';
import { useTranslation } from '../hooks/useTranslation';

interface CopyGeneratorFormProps {
  onSubmit: (request: Omit<CopyRequest, 'language'>) => void;
  isLoading: boolean;
}

const CopyGeneratorForm: React.FC<CopyGeneratorFormProps> = ({ onSubmit, isLoading }) => {
  const { t, isTranslationsLoading } = useTranslation();
  const [formData, setFormData] = useState<Omit<CopyRequest, 'language'>>({
    productName: '',
    productDescription: '',
    targetAudience: '',
    style: CopyStyle.Professional,
    purpose: CopyPurpose.InstagramPost,
    keywords: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.productName && formData.productDescription) {
      onSubmit(formData);
    }
  };
  
  const translatedStyles = !isTranslationsLoading ? (t('copyStyles') as Record<string, string>) : null;
  const translatedPurposes = !isTranslationsLoading ? (t('copyPurposes') as Record<string, string>) : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="productName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('productName')}</label>
        <input
          type="text"
          name="productName"
          id="productName"
          value={formData.productName}
          onChange={handleChange}
          required
          className="block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="productDescription" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('productDescription')}</label>
        <textarea
          name="productDescription"
          id="productDescription"
          rows={5}
          value={formData.productDescription}
          onChange={handleChange}
          required
          className="block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="targetAudience" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('targetAudience')}</label>
        <input
          type="text"
          name="targetAudience"
          id="targetAudience"
          value={formData.targetAudience}
          onChange={handleChange}
          placeholder={t('targetAudiencePlaceholder')}
          className="block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="style" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('copyStyle')}</label>
          <select
            name="style"
            id="style"
            value={formData.style}
            onChange={handleChange}
            className="block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            {STYLE_OPTIONS.map(key => <option key={key} value={CopyStyle[key as keyof typeof CopyStyle]}>{translatedStyles ? translatedStyles[key] : CopyStyle[key as keyof typeof CopyStyle]}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="purpose" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('copyPurpose')}</label>
          <select
            name="purpose"
            id="purpose"
            value={formData.purpose}
            onChange={handleChange}
            className="block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            {PURPOSE_OPTIONS.map(key => <option key={key} value={CopyPurpose[key as keyof typeof CopyPurpose]}>{translatedPurposes ? translatedPurposes[key] : CopyPurpose[key as keyof typeof CopyPurpose]}</option>)}
          </select>
        </div>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="keywords" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('keywords')}</label>
        <input
          type="text"
          name="keywords"
          id="keywords"
          value={formData.keywords}
          onChange={handleChange}
          placeholder={t('keywordsPlaceholder')}
          className="block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={isLoading || !formData.productName || !formData.productDescription}
          className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 dark:disabled:bg-indigo-800 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <>
              <ICONS.Loader className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
              {t('generating')}
            </>
          ) : (
             <>
              <ICONS.Sparkles className="-ml-1 mr-2 h-5 w-5" />
              {t('generateCopy')}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default CopyGeneratorForm;