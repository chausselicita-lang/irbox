import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import Card from '../ui/Card';

export default function KPICard({ label, value, icon: Icon, color = '#F5A623', trend, trendLabel, loading }) {
  return (
    <Card className="p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary font-medium">{label}</span>
        {Icon && (
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${color}18` }}
          >
            <Icon size={18} style={{ color }} />
          </div>
        )}
      </div>

      {loading ? (
        <div className="h-8 bg-border rounded-lg animate-pulse w-20" />
      ) : (
        <span className="font-heading text-2xl font-bold text-text-primary">{value}</span>
      )}

      {trend != null && (
        <div className="flex items-center gap-1.5">
          {trend > 0 ? (
            <TrendingUp size={14} className="text-status-success" />
          ) : trend < 0 ? (
            <TrendingDown size={14} className="text-status-danger" />
          ) : (
            <Minus size={14} className="text-text-muted" />
          )}
          <span
            className={`text-xs ${
              trend > 0 ? 'text-status-success' : trend < 0 ? 'text-status-danger' : 'text-text-muted'
            }`}
          >
            {trendLabel ?? (trend > 0 ? `+${trend}` : trend)}
          </span>
        </div>
      )}
    </Card>
  );
}
