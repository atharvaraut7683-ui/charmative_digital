import {
  Code2,
  Film,
  Globe,
  Layers,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const ICONS = {
  Share2,
  Film,
  Search,
  Globe,
  Code2,
  TrendingUp,
  Sparkles,
  Layers,
};

export default function IconBadge({ name, className = 'w-5 h-5' }) {
  const Icon = ICONS[name] || Sparkles;
  return <Icon className={className} />;
}
