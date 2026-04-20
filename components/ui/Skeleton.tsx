import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'card' | 'chart' | 'avatar';
}

export default function Skeleton({ className, variant = 'text', ...props }: SkeletonProps): JSX.Element {
  const variantClasses = {
    text: 'h-4 w-full',
    card: 'h-32 w-full rounded-xl',
    chart: 'h-[300px] w-full rounded-xl',
    avatar: 'size-10 rounded-full',
  };

  return <div className={cn('animate-pulse rounded-md bg-muted', variantClasses[variant], className)} {...props} />;
}
