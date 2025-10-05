import { Card } from '../card'

export const AnimationComponent = () => {
  return (
    <div className="fn-app-animation fn-grid-item">
      <div className="fn-card-title">Animation Timing Function</div>
      <Card>
        <div className="fn-mg-bt">
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "ease" }}>
            <div />
          </div>
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "ease-in" }}>
            <div />
          </div>
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "ease-out" }}>
            <div />
          </div>
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "ease-in-out" }}>
            <div />
          </div>
          <div className="fn-anm fn-anm-ease" style={{ "--timing-func": "steps(5, end)" }}>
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