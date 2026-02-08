import ModuleCard from '@/components/ModuleCard';
import { useContent } from '@/contexts/ContentContext';

const Index = () => {
  const { modules, subModules, articles } = useContent();

  const getPublishedArticleCount = (moduleId: string) => {
    const subModuleIds = subModules
      .filter(sm => sm.moduleId === moduleId)
      .map(sm => sm.id);
    return articles.filter(a => subModuleIds.includes(a.subModuleId) && a.isPublished).length;
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl text-center mb-12">
        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Learn Data Science
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          A structured learning path from Python basics to machine learning.
          Browse modules and start learning at your own pace.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
        {modules
          .sort((a, b) => a.order - b.order)
          .map(module => (
            <ModuleCard
              key={module.id}
              module={module}
              articleCount={getPublishedArticleCount(module.id)}
            />
          ))}
      </div>
    </div>
  );
};

export default Index;
