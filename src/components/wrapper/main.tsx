import { cn } from '@/lib/utils';
import { ChildrenClassNameProp } from '@/types/fundamentals';

const Main = ({ children, className }: ChildrenClassNameProp) => {
  return (
    <main className={cn('bg-emerald-300 text-slate-900 py-3', className)}>
      {children}
    </main>
  );
};

export default Main;
