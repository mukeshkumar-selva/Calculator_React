import { useEffect, useReducer, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const Inputref = useRef(null)
  const [num, setNum] = useState("")
  const [count, setCount] = useState(0)

  useEffect(() => {
  if (typeof num === "string") {
    if(num.includes('+') || num.includes('-') || num.includes('/') || num.includes('x')){
      setCount(count+1)
    }
  }

  if (Inputref.current) {
    Inputref.current.value = num;
  }
}, [num]);


  const Clear = () => {
    let len = Inputref.current.value.length
    setNum(Inputref.current.value.slice(0, len - 1))
  }

  const handle = (e) => {
    let value = e.target.value
    setNum(prev => prev + value)
  }

  const handleEqual = () => {
    let sym = num.match(/[+\-\/x]/)
    let firstvalue = num.slice(0, sym.index)
    let secondValue = num.slice(sym.index + 1,);
    let symbol = num.charAt(firstvalue.length)
    let Answer;
    setCount(0)
    if (secondValue.includes('%')) {
      let percentValue = secondValue.replace('%', '')
      firstvalue = parseFloat(firstvalue)
      secondValue = parseFloat(percentValue) / 100
    }
    else {
      secondValue = parseFloat(secondValue)
      firstvalue = parseFloat(firstvalue)
    }

    switch (symbol) {
      case '+':
        Answer = firstvalue + secondValue
        Inputref.current.value = parseFloat(Answer.toFixed(2))
        setNum(Answer)
        return
      case '-':
        Answer = firstvalue - secondValue
        Inputref.current.value = parseFloat(Answer.toFixed(2))
        setNum(Answer)
        return
      case 'x':
        Answer = firstvalue * secondValue
        Inputref.current.value = parseFloat(Answer.toFixed(2))
        setNum(Answer)
        return
      case '/':
        if (secondValue === 0) {
          Inputref.current.value = "Error";
          return
        }
        Answer = firstvalue / secondValue
        Inputref.current.value = parseFloat(Answer.toFixed(2))
        setNum(Answer)
        return

    }

  }

  const AllClear = () => {
    setNum("")
    setCount(0)
  }



  return (
    <>
      <div className='calc-page flex items-center justify-center'>
        <div className='calc-body w-70 h-120 border border-sky-500 rounded-3xl flex flex-col justify-end'>
          <input className='mx-5 w-60 h-10 text-right text-2xl' placeholder="0" ref={Inputref} readOnly /><br />
          <div className='key grid grid-cols-4 m-5 gap-3'>
            <button className="border border-sky-500 bg-red-500/20 rounded-2xl p-2" value="1" onClick={AllClear}>AC</button>
            <button className="border border-sky-500 bg-black/20 rounded-2xl p-2" value="1" onClick={Clear}>C</button>
            <button className="border border-sky-500 bg-sky-500/30 rounded-2xl p-2" value="%" onClick={handle} disabled={count > 0}>%</button>
            <button className="border border-sky-500 bg-sky-500/30 rounded-2xl p-2" value="/" onClick={handle} disabled={count > 0}>/</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="1" onClick={handle}>1</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="2" onClick={handle}>2</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="3" onClick={handle}>3</button>
            <button className="border border-sky-500 bg-sky-500/30 rounded-2xl p-2" value="x" onClick={handle} disabled={count > 0}>x</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="4" onClick={handle}>4</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="5" onClick={handle}>5</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="6" onClick={handle}>6</button>
            <button className="row-span-2 border border-sky-500 bg-sky-500/30 rounded-2xl p-2" value="-" onClick={handle} disabled={count > 0}>-</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="7" onClick={handle}>7</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="8" onClick={handle}>8</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="9" onClick={handle}>9</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="00" onClick={handle} >00</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="0" onClick={handle}>0</button>
            <button className="border border-sky-500 bg-white/30 rounded-2xl p-2" value="." onClick={handle}>.</button>
            <button className="row-span-2 border border-sky-500 bg-sky-500/30 rounded-2xl p-2" value="+" onClick={handle} disabled={count > 0}>+</button>
            <button className="col-span-3 border border-sky-500 bg-white/30 rounded-2xl  p-2" value="7" onClick={handleEqual}>=</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
