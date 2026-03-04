export interface NavLink {
  label: string;
  href: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
  details?: string[];
}

export interface RevenueCard {
  title: string;
  description: string;
  featured?: boolean;
}

export interface StatCard {
  number: string;
  target?: number;
  suffix?: string;
  label: string;
  isText?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  location: string;
  type: 'سكراب' | 'هدم' | 'حفر';
  year: string;
  value: string;
  weight?: string;
  duration: string;
  status: 'completed' | 'in-progress';
  highlights: string[];
  image?: string;
}

export interface OpportunityFile {
  name: string;
  url: string;
  type: 'pdf' | 'image' | 'doc';
}

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  location: string;
  type: 'سكراب' | 'هدم' | 'حفر';
  targetAmount: string;
  fundedAmount: string;
  fundedPercentage: number;
  expectedReturn: string;
  duration: string;
  status: 'open' | 'funded' | 'closed';
  crowdfundingUrl: string;
  files: OpportunityFile[];
  highlights: string[];
  postedDate: string;
}
