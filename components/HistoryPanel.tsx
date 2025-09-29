import React, { useState } from 'react';
import { HistoryItem, GeneratedCopy } from '../types';
import { ICONS } from '../constants';
import IconButton from './IconButton';
import { useTranslation } from '../hooks/useTranslation';

type Tab = 'History' | 'Favorites';

interface HistoryPanelProps {
  history: HistoryItem[];
  favorites: GeneratedCopy[];
  onViewHistory: (item: HistoryItem) => void;
  onDeleteHistory: (id: string) => void;
  onRemoveFavorite: (id:string) => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, favorites, onViewHistory, onDeleteHistory, onRemoveFavorite }) => {
  const [activeTab, setActiveTab] = useState<Tab>('History');
  const { t } = useTranslation();

  const TabButton: React.FC<{ tabName: Tab }> = ({ tabName }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex-1 py-2.5 text-sm font-medium transition-colors rounded-md ${
        activeTab === tabName
          ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300'
          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
      }`}
    >
      {t(tabName.toLowerCase() as 'history' | 'favorites')}
    </button>
  );

  return (
    <div className="flex flex-col h-full">
        <div className="p-2 bg-slate-200/50 dark:bg-slate-900/50 rounded-lg flex space-x-1 mb-4">
            <TabButton tabName="History" />
            <TabButton tabName="Favorites" />
        </div>

        <div className="flex-grow overflow-y-auto pr-2 -mr-2">
            {activeTab === 'History' && (
                <div className="space-y-3">
                    {history.length === 0 ? (
                        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">{t('noHistory')}</p>
                    ) : (
                        history.map(item => (
                            <div key={item.id} className="group p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <div className="flex justify-between items-start">
                                    <button onClick={() => onViewHistory(item)} className="text-left flex-grow">
                                        <p className="font-semibold text-sm text-slate-800 dark:text-slate-200 truncate">{item.request.productName}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.timestamp}</p>
                                    </button>
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                        <IconButton icon={<ICONS.Trash className="w-4 h-4" />} onClick={() => onDeleteHistory(item.id)} tooltip={t('delete')}/>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
            {activeTab === 'Favorites' && (
                 <div className="space-y-3">
                     {favorites.length === 0 ? (
                         <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">{t('noFavorites')}</p>
                     ) : (
                         favorites.map(item => (
                             <div key={item.id} className="group p-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                 <p className="text-sm text-slate-700 dark:text-slate-300 mb-2 line-clamp-3">{item.copy}</p>
                                 <div className="flex justify-end">
                                     <IconButton icon={<ICONS.Trash className="w-4 h-4" />} onClick={() => onRemoveFavorite(item.id)} tooltip={t('removeFavorite')}/>
                                 </div>
                             </div>
                         ))
                     )}
                 </div>
            )}
        </div>
    </div>
  );
};

export default HistoryPanel;
