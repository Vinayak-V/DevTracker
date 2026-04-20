import Skeleton from '@/components/ui/Skeleton';

export default function SkillsLoading(): JSX.Element {
  return <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'><Skeleton variant='card' /><Skeleton variant='card' /><Skeleton variant='card' /></div>;
}
