export interface BlogData {
  posts: Post[];
  categories: CategoryDefinition[];
  siteInfo: SiteInfo;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface CategoryDefinition {
  name: string;
  icon: string;
}

export interface Category extends CategoryDefinition {
  count: number;
}

export interface SiteInfo {
  name: string;
  tagline: string;
  description: string;
  email: string;
  social: SocialLinks;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
}
