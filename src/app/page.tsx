import { HeaderLogin } from '@/components/site/header';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <HeaderLogin />
      <main>
        <h1>Welcome to the Home Page</h1>
        <p>This is a sample Next.js application with authentication.</p>
        <Link href='/login'>Go to Login</Link>
      </main>
    </>
  );
}
