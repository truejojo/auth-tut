import Link from 'next/link';

const Logo = () => {
  return (
    <Link
      href='/'
      className='font-merriweather font-bold text-2xl text-rose-600 text-shadow-sm text-shadow-white tracking-wider'
    >
      FBG
    </Link>
  );
};

export default Logo;
