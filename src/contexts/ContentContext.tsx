import { createContext, useContext, useState, ReactNode } from 'react';
import { Module, SubModule, Article } from '@/lib/types';
import { mockModules, mockSubModules, mockArticles } from '@/lib/mockData';

interface ContentContextType {
  modules: Module[];
  subModules: SubModule[];
  articles: Article[];
  addModule: (module: Omit<Module, 'id'>) => void;
  updateModule: (id: string, data: Partial<Module>) => void;
  deleteModule: (id: string) => void;
  addSubModule: (subModule: Omit<SubModule, 'id'>) => void;
  updateSubModule: (id: string, data: Partial<SubModule>) => void;
  deleteSubModule: (id: string) => void;
  addArticle: (article: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateArticle: (id: string, data: Partial<Article>) => void;
  deleteArticle: (id: string) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [modules, setModules] = useState<Module[]>(mockModules);
  const [subModules, setSubModules] = useState<SubModule[]>(mockSubModules);
  const [articles, setArticles] = useState<Article[]>(mockArticles);

  const addModule = (module: Omit<Module, 'id'>) => {
    setModules(prev => [...prev, { ...module, id: String(Date.now()) }]);
  };

  const updateModule = (id: string, data: Partial<Module>) => {
    setModules(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
  };

  const deleteModule = (id: string) => {
    setModules(prev => prev.filter(m => m.id !== id));
    const subIds = subModules.filter(sm => sm.moduleId === id).map(sm => sm.id);
    setSubModules(prev => prev.filter(sm => sm.moduleId !== id));
    setArticles(prev => prev.filter(a => !subIds.includes(a.subModuleId)));
  };

  const addSubModule = (subModule: Omit<SubModule, 'id'>) => {
    setSubModules(prev => [...prev, { ...subModule, id: String(Date.now()) }]);
  };

  const updateSubModule = (id: string, data: Partial<SubModule>) => {
    setSubModules(prev => prev.map(sm => sm.id === id ? { ...sm, ...data } : sm));
  };

  const deleteSubModule = (id: string) => {
    setSubModules(prev => prev.filter(sm => sm.id !== id));
    setArticles(prev => prev.filter(a => a.subModuleId !== id));
  };

  const addArticle = (article: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString().split('T')[0];
    setArticles(prev => [...prev, { ...article, id: String(Date.now()), createdAt: now, updatedAt: now }]);
  };

  const updateArticle = (id: string, data: Partial<Article>) => {
    const now = new Date().toISOString().split('T')[0];
    setArticles(prev => prev.map(a => a.id === id ? { ...a, ...data, updatedAt: now } : a));
  };

  const deleteArticle = (id: string) => {
    setArticles(prev => prev.filter(a => a.id !== id));
  };

  return (
    <ContentContext.Provider value={{
      modules, subModules, articles,
      addModule, updateModule, deleteModule,
      addSubModule, updateSubModule, deleteSubModule,
      addArticle, updateArticle, deleteArticle,
    }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within ContentProvider');
  return context;
}
