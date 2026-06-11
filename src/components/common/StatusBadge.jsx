import { CheckCircle, XCircle, Clock, Eye, Zap } from 'lucide-react';

const StatusBadge = ({ status, size = 'md' }) => {
  const statusConfig = {
    pending: {
      label: 'Pending',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-700',
      icon: Clock,
    },
    shortlisted: {
      label: 'Shortlisted',
      bgColor: 'bg-green-100',
      textColor: 'text-green-700',
      icon: CheckCircle,
    },
    rejected: {
      label: 'Rejected',
      bgColor: 'bg-red-100',
      textColor: 'text-red-700',
      icon: XCircle,
    },
    under_review: {
      label: 'Under Review',
      bgColor: 'bg-amber-100',
      textColor: 'text-amber-700',
      icon: Eye,
    },
    hired: {
      label: 'Hired',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-700',
      icon: Zap,
    },
    active: {
      label: 'Active',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-700',
      icon: CheckCircle,
    },
    expired: {
      label: 'Expired',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-500',
      icon: Clock,
    },
    draft: {
      label: 'Draft',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-600',
      icon: Clock,
    },
    closed: {
      label: 'Closed',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-600',
      icon: XCircle,
    },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-3 py-1 text-sm gap-1.5',
    lg: 'px-4 py-1.5 text-base gap-2',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${config.bgColor} ${config.textColor} ${sizeClasses[size]}`}
    >
      <Icon className={iconSizes[size]} />
      <span>{config.label}</span>
    </span>
  );
};

export default StatusBadge;
