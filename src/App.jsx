import React, { useState } from 'react';
import Intro from './components/Intro';
import MainExperience from './components/MainExperience';

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered && <Intro onComplete={() => setEntered(true)} />}
      {entered && <MainExperience />}
    </>
  );
}