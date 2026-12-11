import { toneParam } from '#components/tone.js'
import { frameParam } from '#components/frame.js'

export default {
  title: 'Split Content',
  description: 'Prose, buttons and a numbered list on one side; on the other a matted photo with a hairline around the mount. The general-purpose section for story, policy and explainer content.',

  content: {
    pretitle: 'Eyebrow label [0-1]',
    title: 'Heading',
    paragraphs: 'Body copy [0-4]',
    items: 'Optional list — `###` heading plus a line, with an optional icon',
    links: 'Buttons [0-2]',
    images: 'One photo — its alt text is the caption; up to three for the collage [1-3]',
  },

  params: {
    photos: {
      type: 'select', label: 'Photos', default: 'single',
      options: [{ value: 'single', label: 'One photo' }, { value: 'collage', label: 'Collage — a main photo with two smaller ones beside it' }],
      description: 'The collage uses the section’s first three photos, the first as the main one. With only one photo it shows that one.',
    },
    flipped: { type: 'boolean', label: 'Photo on the left', default: false },
    frame: frameParam('rounded'),
    listColumns: {
      type: 'select', label: 'List columns',
      options: [{ value: 1, label: '1' }, { value: 2, label: '2' }],
      default: 2,
    },
    monochrome: { type: 'boolean', label: 'Black-and-white photo', default: false },
    captionLabel: { type: 'string', label: 'Caption label', description: 'The italic word before the photo caption — "Fig.", "Still". Empty for none.', default: 'Fig.' },
    tone: toneParam,
  },

  presets: {
    default: { label: 'Photo right', params: { flipped: false } },
    flipped: { label: 'Photo left', params: { flipped: true } },
  },
}
