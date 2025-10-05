import { useState } from 'react'
import { SlInput } from '../shoelace'
import { SlCopyButton } from '../shoelace'
import { Card } from '../card'

const REM_BASE = 16

export const RemComponent = () => {
  const [remValue, setRemValue] = useState(16)

  const calcRemValue = (ev) => {
    const value = ev.target.value
    let rem = 0

    if (value) {
      const parsed = parseInt(value, 10)
      rem = parsed / REM_BASE
      setRemValue(rem)
    } else {
      setRemValue(rem)
    }
  }

  return (
    <div className="fn-app-rem fn-grid-item">
      <div className="fn-card-title">REM Calculator</div>
      <Card>
        <div className="fn-mg-bt">
          <div className="fn-form-group">
            <div className="fn-fg-extend">
              <SlInput type="number" value={remValue} onSlInput={calcRemValue} />
            </div>
            <div>PX</div>
          </div>
        </div>

        <div className="fn-d-flex fn-flex-between">
          <div>
            <div>REM Value</div>
            <div>{remValue}</div>
          </div>
          <div>
            <SlCopyButton value={`${remValue}rem`} />
          </div>
        </div>
      </Card>
    </div>
  )
}