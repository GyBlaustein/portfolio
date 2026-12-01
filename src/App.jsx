import { useCallback, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import Nav, { Progress } from './components/Nav'
import Cover from './components/Cover'
import Contents from './components/Contents'
import Letter from './components/Letter'
import Work from './components/Work'
import Clients from './components/Clients'
import FigmaWork from './components/FigmaWork'
import Lab from './components/Lab'
import Tools from './components/Tools'
import Education from './components/Education'
import Certificates from './components/Certificates'
import Backstage from './components/Backstage'
import Finale from './components/Finale'
import { Cursor, Magnetic, Ticker } from './components/Extras'
import { Intro } from './components/Intro'

const TICKER = ['edição 01', 'front-end', '3D', 'visão computacional', '@blausteinlabs', 'feito em react']

export default function App() {
  const reducedMotion = !!useReducedMotion()
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => setReady(true), [])

  return (
    <>
      <Intro onDone={onDone} reducedMotion={reducedMotion} />
      <Magnetic reducedMotion={reducedMotion} />
      <Cursor reducedMotion={reducedMotion} />
      <a className="skip" href="#sumario">
        Pular para o conteúdo
      </a>
      <Progress />
      <Nav />
      <main>
        <Cover reducedMotion={reducedMotion} ready={ready} />
        <Ticker items={TICKER} reducedMotion={reducedMotion} />
        <Contents reducedMotion={reducedMotion} />
        <Letter reducedMotion={reducedMotion} />
        <Work reducedMotion={reducedMotion} />
        <Clients reducedMotion={reducedMotion} />
        <FigmaWork reducedMotion={reducedMotion} />
        <Lab reducedMotion={reducedMotion} />
        <Tools reducedMotion={reducedMotion} />
        <Education reducedMotion={reducedMotion} />
        <Certificates reducedMotion={reducedMotion} />
        <Backstage reducedMotion={reducedMotion} />
      </main>
      <Finale reducedMotion={reducedMotion} />
    </>
  )
}
