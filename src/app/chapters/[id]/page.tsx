import { chapters } from '@/content/chapters';
import ChapterClient from './ChapterClient';

export function generateStaticParams() {
  return chapters.map((c) => ({ id: String(c.id) }));
}

export default function ChapterPage() {
  return <ChapterClient />;
}
