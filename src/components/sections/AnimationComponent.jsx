import { useState } from 'react'
import { SlSwitch } from '../shoelace'
import { Card } from '../card'

export const AnimationComponent = () => {
  const [pause, setPause] = useState(false)

  const playState = pause ? 'pause' : 'running'

  return (
    <div className="fn-app-animation fn-grid-item">
      <div className="fn-card-title">
        <SlSwitch onSlChange={ev => setPause(ev.target.checked)} />
        Animation Timing Function
      </div>
      <Card>
        <div className="fn-mg-bt">
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "ease", '--play-state': playState }}>
            <div />
          </div>
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "ease-in", '--play-state': playState  }}>
            <div />
          </div>
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "ease-out", '--play-state': playState  }}>
            <div />
          </div>
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "ease-in-out", '--play-state': playState  }}>
            <div />
          </div>
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "steps(5, end)", '--play-state': playState  }}>
            <div />
          </div>
        </div>

        <div>
          <pre>
            <code>
              animation: leftToRight 3s infinite ease;
              <br />
              <br />
              animation: leftToRight 3 infinite ease-in;
              <br />
              <br />
              animation: leftToRight 3s infinite ease-out;
              <br />
              <br />
              animation: leftToRight 3s infinite ease-in-out;
              <br />
              <br />
              animation: leftToRight 3s infinite steps(5, end);
            </code>
          </pre>
        </div>
      </Card>
    </div>
  )
}