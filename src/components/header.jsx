import { SlAvatar } from './shoelace'
import css from '../assets/CSS3_logo.png'

export const Header = () => {
  return (
    <header className="fn-header">
      <div className="fn-header-title">
        CSS Tooling App
      </div>
      <div className="fn-header-actions">
        <div className="fn-header-user">
          <SlAvatar image={css} loading="lazy" />
        </div>
      </div>
    </header>
  )
}