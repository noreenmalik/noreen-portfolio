import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import CVPage from './components/CVPage';
import profile from './data/profile';

function App(){
  const ref = useRef();
  const handlePrint = useReactToPrint({
    content: () => ref.current,
    documentTitle: `${profile.name}-CV`
  });
  return (
    <div style={{padding:20}}>
      <button onClick={handlePrint} style={{marginBottom:12}}>Print / Save as PDF</button>
      <CVPage ref={ref} profile={profile} />
    </div>
  );
}
export default App;
