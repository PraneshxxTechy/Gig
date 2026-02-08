import { useState } from 'react';
import { useContent } from '@/contexts/ContentContext';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Trash2, Edit, FileText } from 'lucide-react';
import { toast } from 'sonner';

export default function Dashboard() {
  const {
    modules, subModules, articles,
    addModule, deleteModule,
    addSubModule, deleteSubModule,
    deleteArticle, updateArticle,
  } = useContent();
  const navigate = useNavigate();

  const [moduleTitle, setModuleTitle] = useState('');
  const [moduleDesc, setModuleDesc] = useState('');
  const [moduleDialogOpen, setModuleDialogOpen] = useState(false);

  const [subTitle, setSubTitle] = useState('');
  const [subDesc, setSubDesc] = useState('');
  const [subParentId, setSubParentId] = useState('');
  const [subDialogOpen, setSubDialogOpen] = useState(false);

  const handleAddModule = () => {
    if (!moduleTitle.trim()) return;
    addModule({ title: moduleTitle, description: moduleDesc, order: modules.length + 1 });
    setModuleTitle('');
    setModuleDesc('');
    setModuleDialogOpen(false);
    toast.success('Module created');
  };

  const handleAddSubModule = () => {
    if (!subTitle.trim() || !subParentId) return;
    const existing = subModules.filter(sm => sm.moduleId === subParentId);
    addSubModule({
      title: subTitle,
      description: subDesc,
      moduleId: subParentId,
      order: existing.length + 1,
    });
    setSubTitle('');
    setSubDesc('');
    setSubParentId('');
    setSubDialogOpen(false);
    toast.success('Sub-module created');
  };

  return (
    <div className="container py-8 max-w-5xl">
      <h1 className="font-display text-3xl font-bold text-foreground mb-8">
        Admin Dashboard
      </h1>

      <Tabs defaultValue="modules">
        <TabsList>
          <TabsTrigger value="modules">Modules</TabsTrigger>
          <TabsTrigger value="submodules">Sub-modules</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
        </TabsList>

        <TabsContent value="modules" className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Modules</h2>
            <Dialog open={moduleDialogOpen} onOpenChange={setModuleDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-1.5 h-4 w-4" /> Add Module
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Module</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input
                      value={moduleTitle}
                      onChange={e => setModuleTitle(e.target.value)}
                      placeholder="Module title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={moduleDesc}
                      onChange={e => setModuleDesc(e.target.value)}
                      placeholder="Brief description"
                    />
                  </div>
                  <Button onClick={handleAddModule} className="w-full">
                    Create Module
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="space-y-2">
            {modules.map(m => (
              <div key={m.id} className="flex items-center justify-between rounded-lg border bg-card p-4">
                <div>
                  <p className="font-medium text-card-foreground">{m.title}</p>
                  <p className="text-sm text-muted-foreground">{m.description}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    deleteModule(m.id);
                    toast.success('Module deleted');
                  }}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
            {modules.length === 0 && (
              <p className="text-sm text-muted-foreground italic py-8 text-center">
                No modules yet. Create your first module to get started.
              </p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="submodules" className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Sub-modules</h2>
            <Dialog open={subDialogOpen} onOpenChange={setSubDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-1.5 h-4 w-4" /> Add Sub-module
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Sub-module</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label>Parent Module</Label>
                    <Select value={subParentId} onValueChange={setSubParentId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select module" />
                      </SelectTrigger>
                      <SelectContent>
                        {modules.map(m => (
                          <SelectItem key={m.id} value={m.id}>
                            {m.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input
                      value={subTitle}
                      onChange={e => setSubTitle(e.target.value)}
                      placeholder="Sub-module title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={subDesc}
                      onChange={e => setSubDesc(e.target.value)}
                      placeholder="Brief description"
                    />
                  </div>
                  <Button onClick={handleAddSubModule} className="w-full">
                    Create Sub-module
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="space-y-2">
            {subModules.map(sm => {
              const parentMod = modules.find(m => m.id === sm.moduleId);
              return (
                <div key={sm.id} className="flex items-center justify-between rounded-lg border bg-card p-4">
                  <div>
                    <p className="font-medium text-card-foreground">{sm.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {parentMod?.title} · {sm.description}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      deleteSubModule(sm.id);
                      toast.success('Sub-module deleted');
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              );
            })}
            {subModules.length === 0 && (
              <p className="text-sm text-muted-foreground italic py-8 text-center">
                No sub-modules yet.
              </p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="articles" className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Articles</h2>
            <Button size="sm" onClick={() => navigate('/admin/article/new')}>
              <Plus className="mr-1.5 h-4 w-4" /> New Article
            </Button>
          </div>
          <div className="space-y-2">
            {articles.map(article => {
              const sub = subModules.find(sm => sm.id === article.subModuleId);
              const mod = sub ? modules.find(m => m.id === sub.moduleId) : null;
              return (
                <div key={article.id} className="flex items-center justify-between rounded-lg border bg-card p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium text-card-foreground truncate">{article.title}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {mod?.title} › {sub?.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-4">
                    <Badge variant={article.isPublished ? 'default' : 'secondary'}>
                      {article.isPublished ? 'Published' : 'Draft'}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        updateArticle(article.id, { isPublished: !article.isPublished });
                        toast.success(article.isPublished ? 'Unpublished' : 'Published');
                      }}
                    >
                      {article.isPublished ? 'Unpublish' : 'Publish'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/admin/article/${article.id}`)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        deleteArticle(article.id);
                        toast.success('Article deleted');
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              );
            })}
            {articles.length === 0 && (
              <p className="text-sm text-muted-foreground italic py-8 text-center">
                No articles yet. Create your first article.
              </p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
