import { z } from 'zod';
import { UserProfile } from '@/types';

// Schema for UserProfile validation - matches the actual UserProfile type
const UserProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  username: z.string(),
  avatar: z.string(),
  type: z.enum(['PROFESSIONAL', 'CLIENT']),
  credits: z.number(),
  location: z.string(),
  bio: z.string(),
  verified: z.boolean().optional(),
  rating: z.number().optional(),
  completedProjects: z.number().optional()
});

/**
 * Safely get and parse an item from localStorage with validation
 */
export function safeGetItem<T>(key: string, schema?: z.ZodSchema<T>): T | null {
  try {
    const item = localStorage.getItem(key);
    if (!item) return null;
    
    const parsed = JSON.parse(item);
    
    if (schema) {
      const result = schema.safeParse(parsed);
      if (!result.success) {
        console.warn(`Invalid data in localStorage for key "${key}":`, result.error);
        localStorage.removeItem(key);
        return null;
      }
      return result.data;
    }
    
    return parsed;
  } catch (error) {
    console.warn(`Error reading localStorage key "${key}":`, error);
    localStorage.removeItem(key);
    return null;
  }
}

/**
 * Safely set an item in localStorage with optional validation
 */
export function safeSetItem<T>(key: string, value: T, schema?: z.ZodSchema<T>): boolean {
  try {
    if (schema) {
      const result = schema.safeParse(value);
      if (!result.success) {
        console.error(`Invalid data for localStorage key "${key}":`, result.error);
        return false;
      }
    }
    
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
    return false;
  }
}

/**
 * Get user profile from localStorage with validation
 */
export function getStoredUser(): UserProfile | null {
  return safeGetItem('b2bico_user', UserProfileSchema) as UserProfile | null;
}

/**
 * Save user profile to localStorage with validation
 */
export function saveUser(user: UserProfile): boolean {
  return safeSetItem('b2bico_user', user, UserProfileSchema);
}

/**
 * Remove user from localStorage
 */
export function removeUser(): void {
  localStorage.removeItem('b2bico_user');
}

/**
 * Get bookmarks for a user
 */
export function getBookmarks(userId: string): string[] {
  const bookmarks = safeGetItem<string[]>(`bookmarks_${userId}`);
  return Array.isArray(bookmarks) ? bookmarks : [];
}

/**
 * Save bookmarks for a user
 */
export function saveBookmarks(userId: string, bookmarks: string[]): boolean {
  return safeSetItem(`bookmarks_${userId}`, bookmarks);
}
