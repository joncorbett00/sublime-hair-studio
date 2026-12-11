import { H1, P, Text, Icon, cn, useWebsite } from '@uniweb/kit'
import { oneLine } from '#utils/text.js'
import { entries } from '#utils/entries.js'
import Button from '#components/Button.jsx'
import Seal from '#components/Seal.jsx'
import { Eyebrow } from '#components/Shout.jsx'
import { frameClass } from '#components/frame.js'
import { buttonLinks, linkProps } from '#utils/links.js'
import { initialOf, wordmarkParts } from '#utils/wordmark.js'

/**
 * Front-door hero, set like a magazine cover. A poster-sized headline,
 * intro and buttons on the left, and a row of headline numbers under a ruled
 * line. On the right, the first photo matted in a frame (`frame`: the
 * upstairs-window arch, a film gate, an oval or square; `flipped` puts it
 * on the left) with a second hairline around
 * it, the second photo laid over its foot (a print, or a Polaroid pinned at an
 * angle — `inset`), the turning seal on top, and a running caption up the
 * side ("Look 01", "Take 01" — `captionLabel`).
 */
export default function Hero({ content, params, block }) {
  const { website } = useWebsite()
  const { pretitle, title, paragraphs, images, data } = content
  const links = buttonLinks(content)
  const {
    layout = 'split',
    frame = 'arch',
    flipped = false,
    inset: insetStyle = 'print',
    captionLabel = 'Look 01',
    stamp = '',
    seal = 'ring',
    sealSize = 'medium',
    sealLetter = '',
    wideTitle = false,
    wideFacts = false,
  } = params
  const shape = frameClass(frame)
  const letter = sealLetter || initialOf(wordmarkParts(website.name).name)
  const facts = entries(data?.facts)
  const [main, inset] = images
  const split = layout !== 'stacked' && main

  const headline = (
    <>
      {pretitle && <Eyebrow block={block} className="mb-8">{pretitle}</Eyebrow>}
      <H1
        text={oneLine(title)}
        className="font-display text-heading text-balance text-[clamp(3.25rem,6.4vw,6.25rem)]/[0.92] font-medium tracking-[-0.035em]"
      />
    </>
  )

  const factList = (width) => facts.length > 0 && (
    <dl className={cn('mt-14 grid grid-cols-3 border-t border-heading', width)}>
      {facts.map((f, i) => (
        <div key={i} className={cn('pr-3 pt-5', i > 0 && 'border-l border-heading/20 pl-4 sm:pl-6')}>
          <Text as="dt" text={f.title} className="font-display whitespace-nowrap text-[1.625rem] font-medium italic leading-none text-heading sm:text-4xl" />
          <Text as="dd" text={f.text} className="caps mt-3 text-[0.5625rem] leading-snug text-subtle sm:text-[0.625rem]" />
        </div>
      ))}
    </dl>
  )

  return (
    <div className="relative mx-auto max-w-[var(--max-content-width)] px-6 pb-20 pt-10 lg:pb-28 lg:pt-14">
      {/* `wideTitle`: the headline runs across the whole hero, above the text
          and photos, instead of in the text column. */}
      {wideTitle && <div className="rise mb-14">{headline}</div>}
      <div className={cn('grid grid-cols-[minmax(0,1fr)] items-center gap-16 lg:gap-12', split && (flipped ? 'lg:grid-cols-[1fr_1.25fr] lg:[&>*:first-child]:order-2' : 'lg:grid-cols-[1.25fr_1fr]'))}>
        <div className="rise">
          {!wideTitle && headline}

          {paragraphs.map((p, i) => (
            <P
              key={i}
              text={p}
              className={cn('text-lg leading-relaxed text-body', split ? 'max-w-lg' : 'max-w-2xl', i === 0 ? 'mt-8' : 'mt-4')}
            />
          ))}

          {links.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-4">
              {links.map((link, i) => (
                <Button key={i} {...linkProps(link)} tone={i === 0 ? 'primary' : 'outline'} size="lg">
                  {link.label}
                  {i === 0 && <Icon name="lu-arrow-right" size="16" />}
                </Button>
              ))}
            </div>
          )}

          {!wideFacts && factList(split ? 'max-w-xl' : 'max-w-3xl')}
        </div>

        {split && (
          <div className={cn('relative mx-auto w-full max-w-[26rem] pb-20 lg:max-w-[31rem]', flipped ? 'lg:ml-0' : 'lg:mr-0')}>
            <figure className="relative ml-14 mr-8 sm:ml-24 sm:mr-10">
              <div className={cn('mat', shape)}>
                <span aria-hidden="true" className="halo" />
                <img
                  src={main.url || main.src}
                  alt={main.alt || ''}
                  className="aspect-[4/5] w-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              {main.alt && (
                <figcaption className="figcap running absolute -right-8 bottom-0 whitespace-nowrap sm:-right-10">
                  {captionLabel && <><b>{captionLabel}</b>&ensp;—&ensp;</>}{main.alt}
                </figcaption>
              )}
            </figure>

            {/* The second photo is laid over the foot of the frame, the way
                prints get pinned over each other on a mood board — or
                continuity Polaroids in wardrobe, tilted, with a deep foot. */}
            {inset && (
              <figure className={cn('mat absolute bottom-0 left-0 w-[48%] p-2', insetStyle === 'polaroid' && '-rotate-3 pb-7')}>
                <img
                  src={inset.url || inset.src}
                  alt={inset.alt || ''}
                  className="aspect-square w-full object-cover"
                  loading="eager"
                />
              </figure>
            )}

            {stamp && (
              <div className="absolute -top-8 right-0">
                <Seal text={stamp} letter={letter} style={seal} size={sealSize} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* `wideFacts`: the headline numbers in one row across the whole hero,
          below the text and photos. */}
      {wideFacts && factList('max-w-none')}
    </div>
  )
}
