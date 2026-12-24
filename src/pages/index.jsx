import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngular, faJs, faReact, faVuejs } from '@fortawesome/free-brands-svg-icons'

import Header from '../components/Header'
import Layout from '../components/layout'
import Nav from '../components/Nav'
import ClampDemo from '../components/ClampDemo'

const frameworks = [
  { id: 'js', name: 'Vanilla JS', icon: faJs, color: '#e8c547', copy: 'Not using a modern UI framework? No problem. Use Clampy in vanilla JavaScript.', link: 'https://github.com/clampy-js/clampy/blob/master/README.md', detail: 'zero dependencies' },
  { id: 'angular', name: 'Angular', icon: faAngular, color: '#df3452', copy: 'The ngx-clampy directive wraps the same functionality with even more features.', link: 'https://github.com/clampy-js/ngx-clampy/blob/master/README.md', detail: 'directive included' },
  { id: 'react', name: 'React', icon: faReact, color: '#4bc4d6', copy: 'A focused React component for the text you need to truncate, wherever it lives.', link: 'https://github.com/clampy-js/react-clampy/blob/master/README.md', detail: 'component included' },
  { id: 'vue', name: 'Vue', icon: faVuejs, color: '#55ba8b', copy: 'A Vue directive with global defaults you can override to fit your system.', link: 'https://github.com/clampy-js/vue-clampy/blob/master/README.md', detail: 'directive included' },
]

const FrameworkCard = ({ framework }) => (
  <article id={framework.id} className="framework-card">
    <div className="framework-card-top">
      <span className="framework-icon" style={{ '--framework-color': framework.color }}><FontAwesomeIcon icon={framework.icon} /></span>
      <span className="framework-detail">{framework.detail}</span>
    </div>
    <h3>{framework.name}</h3>
    <p>{framework.copy}</p>
    <a className="text-link" href={framework.link}>Read the README <span>↗</span></a>
  </article>
)

const Index = () => (
  <Layout>
    <Header />
    <Nav />
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="section-note">A tiny truncation primitive</p>
          <h1 id="hero-title">Clamp the overflow.</h1>
          <p className="hero-lede">Multiline ellipsis truncation for the interfaces you already love — and the ones you are still building.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="https://github.com/clampy-js/clampy/blob/master/README.md">Read the docs <span>↗</span></a>
            <a className="quiet-link" href="#about">See how it works <span>↓</span></a>
          </div>
        </div>
        <div className="hero-stage" data-ui>
          <div className="stage-label"><span className="status-dot"></span> live specimen</div>
          <div className="code-window">
            <div className="code-window-bar"><span></span><span></span><span></span><b>example.js</b></div>
            <pre><code><em>clampy</em>(element, {'{'}<br />  lines: <strong>3</strong>,<br />  ellipsis: <strong>true</strong><br />{'}'})</code></pre>
            <div className="result-row"><span>result</span><p>Clampy keeps your copy readable when…</p></div>
          </div>
          <div className="hero-dots" aria-hidden="true"><i></i><i></i><i></i></div>
          <p className="stage-caption">One small utility. A much calmer interface.</p>
        </div>
      </section>

      <section id="about" className="intro-section section-wrap">
        <div className="section-note">/ overview</div>
        <div className="intro-grid">
          <h2>Text should stop<br /><span>before the layout does.</span></h2>
          <div className="intro-copy"><p>Clampy-js is a simple but effective library to truncate multiline text by adding an ellipsis at the end.</p><p>Keep cards, feeds, menus, and product copy on speaking terms with the screen they live in.</p></div>
        </div>
        <div className="principles" aria-label="Clampy principles"><div><strong>•</strong><span>Readable by default</span></div><div><strong>•</strong><span>Works across frameworks</span></div><div><strong>•</strong><span>Made for real content</span></div></div>
      </section>

      <section className="demo-section" aria-labelledby="demo-title">
        <div className="section-wrap demo-heading"><div className="section-note">/ the live idea</div><h2 id="demo-title">Give every sentence<br /><span>a graceful exit.</span></h2><p>Move through the states. The copy stays useful; the interface stays intact.</p></div>
        <ClampDemo />
      </section>

      <section className="frameworks-section section-wrap" aria-labelledby="framework-title">
        <div className="frameworks-heading"><div className="section-note">/ wherever you build</div><h2 id="framework-title">One idea.<br /><span>Four familiar homes.</span></h2><p>Available in all your favorite UI frameworks... and vanilla JS too.</p></div>
        <div className="framework-grid">{frameworks.map(framework => <FrameworkCard key={framework.id} framework={framework} />)}</div>
      </section>
    </main>
  </Layout>
)

export default Index
