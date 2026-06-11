import { TrendingUp, TrendingDown } from 'lucide-react';

const StatsCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  subtitle,
  color = 'primary',
}) => {
  const colorClasses = {
    primary: {
      icon: 'bg-primary-100 text-primary-500',
      trend: trend > 0 ? 'text-green-600' : 'text-red-600',
    },
    accent: {
      icon: 'bg-accent-100 text-accent-500',
      trend: trend > 0 ? 'text-green-600' : 'text-red-600',
    },
    green: {
      icon: 'bg-green-100 text-green-600',
      trend: trend > 0 ? 'text-green-600' : 'text-red-600',
    },
    red: {
      icon: 'bg-red-100 text-red-600',
      trend: trend > 0 ? 'text-green-600' : 'text-red-600',
    },
  };

  const config = colorClasses[color] || colorClasses.primary;

  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-text-muted mb-1">{title}</p>
          <p className="font-playfair text-3xl font-bold text-primary-500">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-text-muted mt-1">{subtitle}</p>
          )}
          {trend !== undefined && trendValue !== undefined && (
            <div className={`flex items-center gap-1 mt-2 ${config.trend}`}>
              {trend >= 0 ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="text-sm font-medium">{trendValue}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-card ${config.icon}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
