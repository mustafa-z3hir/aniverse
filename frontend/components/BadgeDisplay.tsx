interface Badge {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  earnedAt: string;
}

interface BadgeDisplayProps {
  badges: Badge[];
}

export default function BadgeDisplay({ badges }: BadgeDisplayProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {badges.map((badge) => (
        <div
          key={badge.id}
          className="bg-primary-light rounded-xl p-4 border border-secondary hover:border-accent/50 transition-colors text-center group"
        >
          <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
            {badge.icon || '🏅'}
          </div>
          <h4 className="font-medium text-sm mb-1">{badge.name}</h4>
          {badge.description && (
            <p className="text-xs text-slate-400">{badge.description}</p>
          )}
          <p className="text-xs text-slate-500 mt-2">
            {new Date(badge.earnedAt).toLocaleDateString('tr-TR')}
          </p>
        </div>
      ))}
    </div>
  );
}
