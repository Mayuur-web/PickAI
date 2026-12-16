import {
  AudioLines,
  Briefcase,
  ClipboardList,
  Code2,
  GraduationCap,
  Image as ImageIcon,
  MessageSquare,
  PenLine,
  Sparkles,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  chat: MessageSquare,
  image: ImageIcon,
  video: Video,
  audio: AudioLines,
  code: Code2,
  writing: PenLine,
  productivity: ClipboardList,
  automation: Workflow,
  education: GraduationCap,
  business: Briefcase,
};

export function CategoryIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Sparkles;
  return <Icon className={className} />;
}
