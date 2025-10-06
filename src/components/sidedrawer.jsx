import { SlButton, SlIcon } from './shoelace'

export const Sidedrawer = ({ isOpen = false, onClose }) => {
  return (
    <div className={`fn-app-sidedrawer ${isOpen ? 'is-open' : ''}`}>
      <div className="fn-sd-close">
        <SlButton variant="default" size="small" circle onClick={() => onClose?.()}>
          <SlIcon name="x" />
        </SlButton>
      </div>
      <div>
        <h3>Thanks</h3>
        <p>
          Thank you for checking out my css tooling app. This has been something I wanted to make for a while now as a reference for common things I either need to look up, check syntax, or check other pages for.
        </p>
        <p>
          If you have not checked it out yet go over and give Shoelace.style some love. This web component UI framework is so great I have moved to using it exclusively. If you want to support the new project follow the links from the site.
        </p>
        <p>
          This also allows me to have fun and test cool new layouts, user interactions, and other css bits that fall out of scope from normal day programming. CSS has always been a love of mine so I like to keep up and create fun things.
        </p>
      </div>
    </div>
  )
}