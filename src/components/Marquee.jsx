/**
 * Infinite horizontal ticker. Duplicates children to create a
 * seamless loop. Pass `reverse` to scroll the other direction.
 */
export default function Marquee({ children, reverse = false, speed = 40 }) {
    return (
      <div className="marquee">
        <div
          className={`marquee__track ${reverse ? 'is-reverse' : ''}`}
          style={{ animationDuration: `${speed}s` }}
        >
          <div className="marquee__group">{children}</div>
          <div className="marquee__group" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    )
  }