import { Fragment, useMemo } from 'react'

/**
 * Splits text into letters with staggered entrance animation.
 * Best used on hero headings that appear immediately.
 */
export default function SplitText({ children, delay = 0, as: Tag = 'span' }) {
  const words = useMemo(
    () => String(children).split(' '),
    [children]
  )

  const wordOffsets = useMemo(() => {
    const offsets = []
    let acc = 0
    words.forEach((w) => {
      offsets.push(acc)
      acc += Array.from(w).length
    })
    return offsets
  }, [words])

  return (
    <Tag className="split">
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span className="split__word">
            {Array.from(word).map((ch, ci) => (
              <span
                key={ci}
                className="split__char"
                style={{
                  animationDelay: `${delay + (wordOffsets[wi] + ci) * 22}ms`,
                }}
              >
                {ch}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}