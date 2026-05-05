import {
  TrendingUp,
  DollarSign,
  Globe,
  GitBranch,
  Shield,
  Sparkles,
  Users,
  Package,
} from "lucide-react";

const ICONS = {
  market: Globe,
  competition: Users,
  pricing: DollarSign,
  ksic: GitBranch,
  ipc: Sparkles,
  trend: TrendingUp,
  supply: Package,
  growth: Shield,
};

export default function InsightCard({ category, title, content }) {
  const Icon = ICONS[category] || Sparkles;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-200 border-l-4 border-primary">
      <div className="flex items-start gap-4">
        <div className="bg-primary/10 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
          <div className="text-gray-600 whitespace-pre-wrap leading-relaxed">{content}</div>
        </div>
      </div>
    </div>
  );
}
