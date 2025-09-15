'use client';

import { useUserName } from '@/hooks/use-user';

const GamesPage = () => {
  const name = useUserName();

  return (
    <>
      <h1>Willkommen im Spielebereich{name ? `, ${name}` : ''}!</h1>
    </>
  );
};

export default GamesPage;
