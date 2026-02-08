import { Module } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Code, BarChart3, BrainCircuit, LineChart } from 'lucide-react';

const moduleIcons: Record<string, React.ReactNode> = {
  '1': <Code className="h-5 w-5 text-primary" />,
  '2': <BarChart3 className="h-5 w-5 text-primary" />,
  '3': <BrainCircuit className="h-5 w-5 text-primary" />,
  '4': <LineChart className="h-5 w-5 text-primary" />,
};

interface ModuleCardProps {
  module: Module;
  articleCount: number;
}

export default function ModuleCard({ module, articleCount }: ModuleCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      className="cursor-pointer transition-all duration-200 hover:shadow-md hover:border-primary/30"
      onClick={() => navigate(`/module/${module.id}`)}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="rounded-lg bg-primary/10 p-2.5">
            {moduleIcons[module.id] || <BookOpen className="h-5 w-5 text-primary" />}
          </div>
          <span className="text-sm text-muted-foreground">
            {articleCount} {articleCount === 1 ? 'article' : 'articles'}
          </span>
        </div>
        <CardTitle className="mt-3 font-display text-lg">{module.title}</CardTitle>
        <CardDescription className="text-sm">{module.description}</CardDescription>
      </CardHeader>
    </Card>
  );
}
