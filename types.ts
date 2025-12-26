export enum UserRole {
  GUEST = 'GUEST',
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum View {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  USER_DASHBOARD = 'USER_DASHBOARD',
  USER_SCAN = 'USER_SCAN',
  USER_RESULTS = 'USER_RESULTS',
  USER_REMEDY = 'USER_REMEDY',
  USER_CHAT = 'USER_CHAT',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  ADMIN_USERS = 'ADMIN_USERS',
  ADMIN_KNOWLEDGE = 'ADMIN_KNOWLEDGE',
  ADMIN_PROMPTS = 'ADMIN_PROMPTS'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Blocked';
  lastActivity: string;
}

export interface RemedyStep {
  time: string;
  action: string;
  duration?: string;
}

export interface Remedy {
  id: string;
  title: string;
  condition: string;
  description: string;
  timeline: RemedyStep[];
  ingredients: string[];
}

export interface ScanResult {
  condition: string;
  interpretation: string;
  remedyId: string;
  confidence: number;
}