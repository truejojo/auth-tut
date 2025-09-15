import { cn } from '@/lib/utils';
import { CenterProps } from '@/types/fundamentals';

const Center = ({ children, className, fullScreen = false }: CenterProps) => {
  return (
    <div
      className={cn(
        'grid w-full place-items-center',
        fullScreen ? 'min-h-dvh' : 'h-full',
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Center;
