export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
}

export interface SubModule {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  order: number;
}

export interface Article {
  id: string;
  subModuleId: string;
  title: string;
  content: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}
