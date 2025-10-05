import { useState } from 'react'
import { SlSelect, SlOption } from '../shoelace'
import { Card } from '../card'

export const ImageComponent = () => {
  const [imageFit, setImageFit] = useState('fill')

  const handleChange = (ev) => {
    const fit = ev.target.value
    setImageFit(fit)
  }

  return (
    <div className="fn-app-image fn-grid-item">
      <div className="fn-card-title">Image (object-fit)</div>
      <Card>
        <div className="fn-mg-bt" style={{ "--image-fit": imageFit }}>
          <img
            src="https://images.unsplash.com/photo-1566895291281-ea63efd4bdbc?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="image test"
            className="fn-img-el"
          />
        </div>

        <div className="fn-mg-bt">
          <SlSelect value={imageFit} onSlChange={handleChange}>
            <SlOption value="fill">Fill</SlOption>
            <SlOption value="contain">Contain</SlOption>
            <SlOption value="cover">Cover</SlOption>
            <SlOption value="none">None</SlOption>
            <SlOption value="scale-down">Scale Down</SlOption>
          </SlSelect>
        </div>

        <div>
          <pre>
            <code>
              img {'{'}
                <br />
                &nbsp;&nbsp;object-fit: {imageFit};
                <br />
              {'}'}
            </code>
          </pre>
        </div>
      </Card>
    </div>
  )
}