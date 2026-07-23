import { useState } from 'react'

function App() {
  const [a, setA] = useState(['', '', '', '', '', '', '', '', ''])
  const [b, setB] = useState(true)
  const [c, setC] = useState('')
  const [d, setD] = useState(0)
  const [e, setE] = useState(0)
  const [f, setF] = useState(0)

  function doTheThing(x: number) {
    if (c !== '') {
      return
    }
    if (a[x] !== '') {
      return
    }
    const tmp = a.slice()
    if (b === true) {
      tmp[x] = 'X'
    } else {
      tmp[x] = 'O'
    }
    setA(tmp)
    setB(!b)
    if (tmp[0] !== '' && tmp[0] === tmp[1] && tmp[1] === tmp[2]) {
      setC(tmp[0])
      if (tmp[0] === 'X') {
        setD(d + 1)
      } else {
        setE(e + 1)
      }
      return
    }
    if (tmp[3] !== '' && tmp[3] === tmp[4] && tmp[4] === tmp[5]) {
      setC(tmp[3])
      if (tmp[3] === 'X') {
        setD(d + 1)
      } else {
        setE(e + 1)
      }
      return
    }
    if (tmp[6] !== '' && tmp[6] === tmp[7] && tmp[7] === tmp[8]) {
      setC(tmp[6])
      if (tmp[6] === 'X') {
        setD(d + 1)
      } else {
        setE(e + 1)
      }
      return
    }
    if (tmp[0] !== '' && tmp[0] === tmp[3] && tmp[3] === tmp[6]) {
      setC(tmp[0])
      if (tmp[0] === 'X') {
        setD(d + 1)
      } else {
        setE(e + 1)
      }
      return
    }
    if (tmp[1] !== '' && tmp[1] === tmp[4] && tmp[4] === tmp[7]) {
      setC(tmp[1])
      if (tmp[1] === 'X') {
        setD(d + 1)
      } else {
        setE(e + 1)
      }
      return
    }
    if (tmp[2] !== '' && tmp[2] === tmp[5] && tmp[5] === tmp[8]) {
      setC(tmp[2])
      if (tmp[2] === 'X') {
        setD(d + 1)
      } else {
        setE(e + 1)
      }
      return
    }
    if (tmp[0] !== '' && tmp[0] === tmp[4] && tmp[4] === tmp[8]) {
      setC(tmp[0])
      if (tmp[0] === 'X') {
        setD(d + 1)
      } else {
        setE(e + 1)
      }
      return
    }
    if (tmp[2] !== '' && tmp[2] === tmp[4] && tmp[4] === tmp[6]) {
      setC(tmp[2])
      if (tmp[2] === 'X') {
        setD(d + 1)
      } else {
        setE(e + 1)
      }
      return
    }
    if (
      tmp[0] !== '' &&
      tmp[1] !== '' &&
      tmp[2] !== '' &&
      tmp[3] !== '' &&
      tmp[4] !== '' &&
      tmp[5] !== '' &&
      tmp[6] !== '' &&
      tmp[7] !== '' &&
      tmp[8] !== ''
    ) {
      setC('draw')
      setF(f + 1)
    }
  }

  return (
    <div style={{ width: '400px', margin: '40px auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1 style={{ fontSize: '28px' }}>tic tac toe</h1>
      <div style={{ marginBottom: '10px', fontSize: '18px' }}>
        {c === 'draw' ? 'its a draw!!' : c !== '' ? 'winner is ' + c : b === true ? 'X turn' : 'O turn'}
      </div>
      <div style={{ marginBottom: '10px' }}>
        X: {d} | O: {e} | draws: {f}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(0)}
        >
          {a[0]}
        </div>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(1)}
        >
          {a[1]}
        </div>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(2)}
        >
          {a[2]}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(3)}
        >
          {a[3]}
        </div>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(4)}
        >
          {a[4]}
        </div>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(5)}
        >
          {a[5]}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(6)}
        >
          {a[6]}
        </div>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(7)}
        >
          {a[7]}
        </div>
        <div
          style={{ width: '80px', height: '80px', border: '2px solid black', fontSize: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          onClick={() => doTheThing(8)}
        >
          {a[8]}
        </div>
      </div>
      <button
        style={{ marginTop: '15px', marginRight: '10px', padding: '8px 16px', fontSize: '14px', cursor: 'pointer' }}
        onClick={() => {
          setA(['', '', '', '', '', '', '', '', ''])
          setB(true)
          setC('')
        }}
      >
        new round
      </button>
      <button
        style={{ marginTop: '15px', padding: '8px 16px', fontSize: '14px', cursor: 'pointer' }}
        onClick={() => {
          setA(['', '', '', '', '', '', '', '', ''])
          setB(true)
          setC('')
          setD(0)
          setE(0)
          setF(0)
        }}
      >
        reset all
      </button>
    </div>
  )
}

export default App
