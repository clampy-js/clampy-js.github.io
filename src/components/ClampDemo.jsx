import React, { useState } from 'react'

const states = [
  { label: 'full sentence', text: 'Clampy keeps your interface readable when copy gets long.' },
  { label: 'two lines', text: 'Clampy keeps your interface readable when copy gets…' },
  { label: 'three lines', text: 'Clampy keeps your interface readable when…' },
  { label: 'clean exit', text: 'Clampy keeps your copy useful.' },
]

const ClampDemo = () => {
  const [step, setStep] = useState(2)
  const current = states[step]

  return (
    <div className="demo-shell" data-ui>
      <div className="demo-panel"><div className="demo-panel-top"><span>clampy-demo</span><span>interactive</span></div><div className="demo-content"><p className="demo-label">{current.label}</p><p className={`demo-copy demo-copy-${step}`}>{current.text}</p><div className="demo-meta"><span>maxLines: {step + 1}</span><span>ellipsis: true</span></div></div></div>
      <div className="demo-controls"><label htmlFor="demo-range">Choose a stopping point</label><input id="demo-range" type="range" min="0" max="3" step="1" value={step} onChange={event => setStep(Number(event.target.value))} /><div className="demo-stops">{states.map((item, index) => <span className={index === step ? 'active' : ''} key={item.label}>{item.label}</span>)}</div></div>
    </div>
  )
}

export default ClampDemo
