import { useParams, useNavigate } from 'react-router-dom';
import { useContent } from '@/contexts/ContentContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Markdown from 'react-markdown';

export default function ArticlePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { modules, subModules, articles } = useContent();
  const { isAdmin } = useAuth();

  const article = articles.find(a => a.id === id);

  if (!article || (!article.isPublished && !isAdmin)) {
    return (
      <div className="container py-12 text-center">
        <p className="text-muted-foreground">Article not found.</p>
        <Button variant="link" onClick={() => navigate('/')}>Back to Home</Button>
      </div>
    );
  }

  const subModule = subModules.find(sm => sm.id === article.subModuleId);
  const module = subModule ? modules.find(m => m.id === subModule.moduleId) : null;

  // Detect if content is HTML (from Tiptap) or Markdown
  const isHTML = article.content.trim().startsWith('<');

  return (
    <div className="container py-8 max-w-3xl">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Back
        </Button>
        {module && (
          <>
            <span className="text-border">·</span>
            <span
              className="cursor-pointer hover:text-foreground transition-colors"
              onClick={() => navigate(`/module/${module.id}`)}
            >
              {module.title}
            </span>
          </>
        )}
        {subModule && (
          <>
            <span>›</span>
            <span>{subModule.title}</span>
          </>
        )}
      </div>

      {!article.isPublished && (
        <div className="mb-6 rounded-lg border border-accent bg-accent/10 px-4 py-3 text-sm text-accent-foreground">
          <strong>Draft</strong> — This article is not published yet.
        </div>
      )}

      <article className="article-content">
        {isHTML ? (
          <div dangerouslySetInnerHTML={{ __html: article.content }} />
        ) : (
          <Markdown>{article.content}</Markdown>
        )}
      </article>
    </div>
  );
}
