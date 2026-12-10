import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sun Devil: maroon-tinted darks, warm gold-tinted lights.
const { theme, problems } = makeColors({
  label: 'Sun Devil',
  roles: { accent: '#8c1d40', danger: '#c0392b', success: '#3f7d4a', warning: '#c98a00', pro: '#7a4f8f' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6efe6',
        'surface-1': '#faf5ee',
        'surface-2': '#fffaf2',
        'text-primary': '#2b1218',
        'text-secondary': '#55313a',
        'text-muted': '#6e4c55',
      },
    },
  },
  dark: {
    roles: { accent: '#ffc627' },
    gray: {
      anchors: {
        'surface-0': '#1d0d12',
        'surface-1': '#26121a',
        'surface-2': '#2f1721',
        'surface-3': '#38202a',
        'text-primary': '#f7ece6',
        'text-secondary': '#dcc6c1',
        'text-muted': '#b9a09f',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
