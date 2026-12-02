import type { Metadata } from 'next';
import { pageMetadata } from '@/utils/pageMetadata';

export const metadata: Metadata = pageMetadata('/stuff/projects');

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
