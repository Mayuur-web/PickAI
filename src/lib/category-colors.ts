export interface CategoryStyle {
  icon: string;
  gradient: string;
  text: string;
  dot: string;
}

export const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  chat: {
    icon: "border-accent-violet/25 bg-accent-violet/10 text-accent-violet",
    gradient: "from-accent-violet/15 via-accent-violet/5 to-transparent",
    text: "text-accent-violet",
    dot: "bg-accent-violet",
  },
  image: {
    icon: "border-accent-coral/25 bg-accent-coral/10 text-accent-coral",
    gradient: "from-accent-coral/15 via-accent-coral/5 to-transparent",
    text: "text-accent-coral",
    dot: "bg-accent-coral",
  },
  video: {
    icon: "border-accent-orange/25 bg-accent-orange/10 text-accent-orange",
    gradient: "from-accent-orange/15 via-accent-orange/5 to-transparent",
    text: "text-accent-orange",
    dot: "bg-accent-orange",
  },
  audio: {
    icon: "border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan",
    gradient: "from-accent-cyan/15 via-accent-cyan/5 to-transparent",
    text: "text-accent-cyan",
    dot: "bg-accent-cyan",
  },
  code: {
    icon: "border-accent-blue/25 bg-accent-blue/10 text-accent-blue",
    gradient: "from-accent-blue/15 via-accent-blue/5 to-transparent",
    text: "text-accent-blue",
    dot: "bg-accent-blue",
  },
  writing: {
    icon: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber",
    gradient: "from-accent-amber/15 via-accent-amber/5 to-transparent",
    text: "text-accent-amber",
    dot: "bg-accent-amber",
  },
  productivity: {
    icon: "border-accent-teal/25 bg-accent-teal/10 text-accent-teal",
    gradient: "from-accent-teal/15 via-accent-teal/5 to-transparent",
    text: "text-accent-teal",
    dot: "bg-accent-teal",
  },
  automation: {
    icon: "border-accent-lime/25 bg-accent-lime/10 text-accent-lime",
    gradient: "from-accent-lime/15 via-accent-lime/5 to-transparent",
    text: "text-accent-lime",
    dot: "bg-accent-lime",
  },
  education: {
    icon: "border-accent-pink/25 bg-accent-pink/10 text-accent-pink",
    gradient: "from-accent-pink/15 via-accent-pink/5 to-transparent",
    text: "text-accent-pink",
    dot: "bg-accent-pink",
  },
  business: {
    icon: "border-accent-indigo/25 bg-accent-indigo/10 text-accent-indigo",
    gradient: "from-accent-indigo/15 via-accent-indigo/5 to-transparent",
    text: "text-accent-indigo",
    dot: "bg-accent-indigo",
  },
};

export function categoryStyle(id: string): CategoryStyle {
  return CATEGORY_STYLES[id] ?? CATEGORY_STYLES.chat;
}
