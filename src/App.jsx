import { Header } from './components/header'
import { Sidenav } from './components/sidenav'
import { RemComponent } from './components/sections/RemComponent'
import { GradientComponent } from './components/sections/Gradient'
import { MarkdownComponent } from './components/sections/MarkdownComponent'
import { ImageComponent } from './components/sections/ImageComponent'
import { AnimationComponent } from './components/sections/AnimationComponent'

function App() {
  return (
    <div className="fn-core">
      <Sidenav />
      <div className="fn-app">
        <Header />
        <div className="fn-app-content">
          <div className="fn-app-grid">
            <RemComponent />
            <GradientComponent />
            <MarkdownComponent />
            <ImageComponent />
            <AnimationComponent />

            {/* TEST GRID */}
            {/* <div className="fn-grid fn-grid-t1">ONE</div>
            <div className="fn-grid fn-grid-t2">TWO</div>
            <div className="fn-grid fn-grid-t3">THREE</div>
            <div className="fn-grid fn-grid-t4">FOUR</div>
            <div className="fn-grid fn-grid-t5">FIVE</div>
            <div className="fn-grid fn-grid-t6">SIX</div>
            <div className="fn-grid fn-grid-t">SEVEN</div> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
