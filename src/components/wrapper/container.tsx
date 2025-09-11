import { cn } from '@/lib/utils';
import { ChildrenClassNameProp } from '@/types/fundamentals';

const Container = ({ children, className }: ChildrenClassNameProp) => {
  return <div className={cn('fbg-container', className)}>{children}</div>;
};

const ContainerLarge = ({ children, className }: ChildrenClassNameProp) => {
  return <div className={cn('fbg-container-width', className)}>{children}</div>;
};

export { Container, ContainerLarge };
