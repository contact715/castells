import React from 'react';

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export type PageView =
  | 'home'
  | 'case-study'
  | 'work'
  | 'about'
  | 'blog'
  | 'blog-post'
  | 'contact'
  | 'book'
  | 'not-found'
  | 'team'
  | 'author'
  | 'service'
  | 'industry'
  | 'services'
  | 'pricing'
  | 'roseville'
  | 'learn'
  | 'answer'
  | 'academy'
  | 'academy-track'
  | 'academy-lesson'
  | 'industries'
  | 'thank-you'
  | 'privacy-policy'
  | 'terms'
  | 'cookie-policy'
  | 'lead-form'
  | 'lead-thank-you';

// Type for navigation data (project, service, industry)
export interface NavigationData {
  id?: string | number;
  name?: string;
  [key: string]: unknown;
}

export type NavigateFn = (page: PageView, data?: NavigationData) => void;