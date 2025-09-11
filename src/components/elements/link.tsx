import Link from 'next/link';
import { ChildrenProp } from '@/types/fundamentals';

type LinkElementProps = ChildrenProp & {
  href: string;
};

const LinkElement = ({ href, children }: LinkElementProps) => {
  return (
    <Link href={href} className='underline'>
      {children}
    </Link>
  );
};

export default LinkElement;
