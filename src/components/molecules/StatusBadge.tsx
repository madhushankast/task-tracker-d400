import { Badge } from '@/components/atoms/Badge';
import { Status } from '@/types';

const map: Record<Status, { label: string; variant: 'default' | 'info' | 'success' }> = {
  TODO: { label: 'To Do', variant: 'default' },
  IN_PROGRESS: { label: 'In Progress', variant: 'info' },
  DONE: { label: 'Done', variant: 'success' },
};

export function StatusBadge({ status }: { status: Status }) {
  const { label, variant } = map[status];
  return <Badge variant={variant}>{label}</Badge>;
}
