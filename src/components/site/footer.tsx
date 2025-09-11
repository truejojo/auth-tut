import { ContainerLarge } from '@/components/wrapper/container';
import SecondaryNav from '@/components/site/secondary-nav';

const Footer = () => {
  return (
    <footer className='bg-emerald-700 py-4'>
      <ContainerLarge className='flex justify-center'>
        <SecondaryNav />
      </ContainerLarge>
    </footer>
  );
};

export default Footer;
