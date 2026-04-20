import Skeleton from '@/components/ui/Skeleton';

export default function DashboardLoading(): JSX.Element {
  return <div className="space-y-4"><Skeleton variant="card" /><Skeleton variant="chart" /></div>;
}
