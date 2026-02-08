import { useParams, useNavigate } from 'react-router-dom';
import { useContent } from '@/contexts/ContentContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText, ChevronRight } from 'lucide-react';

export default function ModulePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { modules, subModules, articles } = useContent();

  const module = modules.find(m => m.id === id);
  const moduleSubModules = subModules
    .filter(sm => sm.moduleId === id)
    .sort((a, b) => a.order - b.order);

  if (!module) {
    return (
      <div className="container py-12 text-center">
        <p className="text-muted-foreground">Module not found.</p>
        <Button variant="link" onClick={() => navigate('/')}>Back to Home</Button>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-4xl">
      <Button variant="ghost" size="sm" onClick={() => navigate('/')} className="mb-6">
        <ArrowLeft className="mr-1.5 h-4 w-4" />
        All Modules
      </Button>

      <h1 className="font-display text-3xl font-bold text-foreground">{module.title}</h1>
      <p className="mt-2 text-muted-foreground">{module.description}</p>

      <div className="mt-8 space-y-8">
        {moduleSubModules.map(sub => {
          const subArticles = articles.filter(
            a => a.subModuleId === sub.id && a.isPublished
          );
          return (
            <section key={sub.id}>
              <h2 className="font-display text-xl font-semibold text-foreground mb-1">
                {sub.title}
              </h2>
              <p className="text-sm text-muted-foreground mb-3">{sub.description}</p>
              {subArticles.length > 0 ? (
                <div className="space-y-2">
                  {subArticles.map(article => (
                    <Card
                      key={article.id}
                      className="cursor-pointer transition-all duration-200 hover:shadow-sm hover:border-primary/20"
                      onClick={() => navigate(`/article/${article.id}`)}
                    >
                      <div className="flex items-center justify-between px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <FileText className="h-4 w-4 text-primary" />
                          <span className="font-medium text-sm">{article.title}</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">
                  No published articles yet.
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
