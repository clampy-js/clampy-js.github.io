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

const benchmarkUrl = 'https://github.com/clampy-js/clampy/blob/v2.0.0/tools/benchmark-clamp.mjs'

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
      <section className="hero release-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">Less text.<br />Less waiting.</h1>
          <p className="hero-lede">Clampy 2.0 adds opt-in binary search for fast multiline truncation of long plain text.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#demo">Try the demo <span aria-hidden="true">↓</span></a>
            <a className="quiet-link" href="#about">See the options <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="hero-stage benchmark">
          <p className="benchmark-figure">~850×<span> faster</span></p>
          <dl className="benchmark-times">
            <div><dt>Linear search</dt><dd>2.47 s</dd></div>
            <div><dt>Binary search</dt><dd>2.9 ms</dd></div>
          </dl>
          <figcaption>Local Chromium benchmark, 2,000 words clamped to two lines. Same output, with 27 height reads instead of 5,995. Short text may see little or no gain.</figcaption>
          <a className="benchmark-link" href={benchmarkUrl}>View the benchmark script <span aria-hidden="true">↗</span></a>
        </figure>
      </section>

      <section id="about" className="intro-section section-wrap release-options" aria-labelledby="options-title">
        <div className="intro-grid">
          <div className="intro-copy">
            <h2 id="options-title">Two opt-in options</h2>
            <p>Choose <code>search: 'binary'</code> when shortening plain text can’t make it taller. The default is still linear search, and nested markup keeps the linear path.</p>
            <p>Add <code>reportDidClamp: true</code> to get a boolean for showing a “Read more” button only when text was cut.</p>
            <a className="text-link" href="https://github.com/clampy-js/clampy/tree/v2.0.0#readme">Read the v2 docs <span aria-hidden="true">↗</span></a>
          </div>
          <div className="code-window">
            <pre><code>{"import { clamp }\n  from '@clampy-js/clampy'\n\nconst { didClamp } = "}<em>clamp</em>{"(element, {\n  clamp: "}<strong>{"'2'"}</strong>{",\n  search: "}<strong>{"'binary'"}</strong>{",\n  reportDidClamp: "}<strong>true</strong>{",\n})\n\nreadMore.hidden = !didClamp"}</code></pre>
          </div>
        </div>
      </section>

      <section id="demo" className="demo-section" aria-labelledby="demo-title">
        <div className="section-wrap demo-heading">
          <h2 id="demo-title">Try binary search</h2>
          <p>Set a line limit. Clampy measures the rendered text and cuts it to fit.</p>
        </div>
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
