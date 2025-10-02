// src/app/page.tsx
import LatestNews from '../components/LatestNews';
import InternationalNews from '../components/InternationalNews';

export default function Home() {
  return (
    <>
      <LatestNews />
      <InternationalNews /> 
    </>
  );
}
