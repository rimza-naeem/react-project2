import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import Entry from './components/Entry'


 function App() {
  

  return (
    <>
      <Header/>
       <Entry
       img="./mount.jpg"
       place="JAPAN"
       location="https://www.google.com/search?q=mount+fuji+location"
       title="MOUNT FUJI"
       dates="12 jan,2027 - 24 jan,2027"
       text=" mount fuji is bla blab...
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"


       />
      <Entry
      img="./opera.jpg"
       place="AUSTRALIA"
       location="https://www.google.com/search?q=mount+fuji+location"
       title="SYDNEY OPERA HOSE"
       dates="26 jan,2027 - 28 jan,2027"
       text=" Opera house is is bla blab...
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      />
      <Entry
      img="./jord.jpg"
       place="NORWAY"
       location="https://www.google.com/search?q=mount+fuji+location"
       title="GEIRANGERFORD"
       dates="29 jan,2027 - 31 jan,2027"
       text=" Ford is is bla blab...
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      />
      
      
     { /* <Jokes 
      setup="blaaaaaaaaaaaaaaaa"/>
      <Jokes
      setup="heeeheeeeeeeeeee"/>
      <Jokes
      setup="bleeeeeeeeeeeeeeeh"/>
      <jokes
      setup="hahaaaaaaaaaaaaaaaah"/>
      <Jokes
      setup="lollllllllllllllll"/> */}
    </>
  )
}

export default App
