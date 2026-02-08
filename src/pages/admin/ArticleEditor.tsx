import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useContent } from '@/contexts/ContentContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Save, Send } from 'lucide-react';
import { toast } from 'sonner';
import TiptapEditor from '@/components/TiptapEditor';

export default function ArticleEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { modules, subModules, articles, addArticle, updateArticle } = useContent();

  const isNew = id === 'new';
  const existing = !isNew ? articles.find(a => a.id === id) : null;

  const [title, setTitle] = useState(existing?.title || '');
  const [content, setContent] = useState(existing?.content || '');
  const [subModuleId, setSubModuleId] = useState(existing?.subModuleId || '');
  const [selectedModuleId, setSelectedModuleId] = useState('');

  useEffect(() => {
    if (existing) {
      const sub = subModules.find(sm => sm.id === existing.subModuleId);
      if (sub) setSelectedModuleId(sub.moduleId);
    }
  }, [existing, subModules]);

  const filteredSubModules = subModules.filter(sm => sm.moduleId === selectedModuleId);

  const handleSave = (publish: boolean) => {
    if (!title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    if (!subModuleId) {
      toast.error('Please select a module and sub-module');
      return;
    }

    if (isNew) {
      addArticle({ title, content, subModuleId, isPublished: publish });
    } else if (existing) {
      updateArticle(existing.id, { title, content, subModuleId, isPublished: publish });
    }

    toast.success(publish ? 'Article published!' : 'Draft saved!');
    navigate('/admin');
  };

  return (
    <div className="container py-8 max-w-6xl">
      <Button variant="ghost" size="sm" onClick={() => navigate('/admin')} className="mb-6">
        <ArrowLeft className="mr-1.5 h-4 w-4" />
        Back to Dashboard
      </Button>

      <h1 className="font-display text-2xl font-bold text-foreground mb-6">
        {isNew ? 'New Article' : 'Edit Article'}
      </h1>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Title</Label>
          <Input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Article title"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Module</Label>
            <Select
              value={selectedModuleId}
              onValueChange={v => {
                setSelectedModuleId(v);
                setSubModuleId('');
              }}
            >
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
            <Label>Sub-module</Label>
            <Select
              value={subModuleId}
              onValueChange={setSubModuleId}
              disabled={!selectedModuleId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select sub-module" />
              </SelectTrigger>
              <SelectContent>
                {filteredSubModules.map(sm => (
                  <SelectItem key={sm.id} value={sm.id}>
                    {sm.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Content</Label>
          <TiptapEditor content={content} onChange={setContent} />
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleSave(false)}>
            <Save className="mr-1.5 h-4 w-4" /> Save Draft
          </Button>
          <Button onClick={() => handleSave(true)}>
            <Send className="mr-1.5 h-4 w-4" /> Publish
          </Button>
        </div>
      </div>
    </div>
  );
}
