import { useState } from 'react'
import { SlColorPicker } from '../shoelace'
import { SlInput } from '../shoelace'
import { Card } from '../card'

export const GradientComponent = () => {
  const [rotateDeg, setRotateDeg] = useState('90')
  const [startColor, setStartColor] = useState("#fff")
  const [endColor, setEndColor] = useState("#000")

  const handleStartColor = (ev) => {
    const color = ev.target.value
    setStartColor(color)
  }

  const handleEndColor = (ev) => {
    const color = ev.target.value
    setEndColor(color)
  }

  const handleRotate = (ev) => {
    const deg = ev.target.value
    if (deg) {
      setRotateDeg(deg)
    } else {
      setRotateDeg(`0`)
    }
  }

  return (
    <div className="fn-app-gradient fn-grid-item">
      <div className="fn-card-title">Gradient Editor</div>
      <Card>
        <div className="fn-mg-bt">
          <SlInput label="Rotate Deg" value={rotateDeg} onSlInput={handleRotate} />
        </div>
        <div className="fn-color-container">
          <div>
            <div className="fn-mg-bt">Start Color</div>
            <div className="fn-mg-bt">
              <SlColorPicker opacity onSlChange={handleStartColor} value={startColor} />
            </div>
          </div>
          <div>
            <div className="fn-mg-bt">End Color</div>
            <div className="fn-mg-bt">
              <SlColorPicker opacity onSlChange={handleEndColor} value={endColor} />
            </div>
          </div>
        </div>
        <div className="fn-mg-bt">
          <div className="fn-color-preview" style={{ "--color-deg": `${rotateDeg}deg`, "--color1-bg": startColor, "--color2-bg": endColor }} />
        </div>
        <div>
          <Card>
            <pre>
              <code>
                background: linear-gradient({`${rotateDeg}deg`}, {startColor}, {endColor})
              </code>
            </pre>
          </Card>
        </div>
      </Card>
    </div>
  )
}