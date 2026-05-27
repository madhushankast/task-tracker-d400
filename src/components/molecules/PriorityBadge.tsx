import { Badge } from '@/components/atoms/Badge';
import { Priority } from '@/types';

const map: Record<Priority, { label: string; variant: 'danger' | 'warning' | 'info' }> = {
  HIGH: { label: 'High', variant: 'danger' },
  MEDIUM: { label: 'Medium', variant: 'warning' },
  LOW: { label: 'Low', variant: 'info' },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { label, variant } = map[priority];
  return <Badge variant={variant}>{label}</Badge>;
}
