
export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  type: 'security' | 'development' | 'leadership';
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Leadership {
  role: string;
  organization: string;
}
