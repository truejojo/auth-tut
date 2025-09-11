import { cn } from '@/lib/utils';
import { ChildrenClassNameProp } from '@/types/fundamentals';

const H1 = ({ children, className }: ChildrenClassNameProp) => {
  return (
    <h1 className={cn('font-merriweather text-5xl', className)}>{children}</h1>
  );
};

const H2 = ({ children, className }: ChildrenClassNameProp) => {
  return (
    <h2 className={cn('font-merriweather text-4xl', className)}>{children}</h2>
  );
};

const H3 = ({ children, className }: ChildrenClassNameProp) => {
  return (
    <h3 className={cn('font-merriweather text-3xl', className)}>{children}</h3>
  );
};

export { H1, H2, H3 };
