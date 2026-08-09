/* Tailwind Play CDN configuration — FAIRNESS 2027
 *
 * NOT a Node/PostCSS config. Deliberately named tailwind-config.js rather than
 * tailwind.config.js: this is a browser script that assigns window.tailwind.config for the
 * CDN build at <https://cdn.tailwindcss.com>. If it carried the canonical filename, anyone
 * later running `npx tailwindcss` would expect it to be picked up — and it would not be,
 * because a real config exports an object instead of assigning one.
 *
 * LOAD ORDER MATTERS. index.html must load this immediately after the CDN script, as a plain
 * blocking <script src> with no defer/async. The CDN defines window.tailwind on execution and
 * does its first build at DOMContentLoaded; a synchronous script in between lands in that
 * window. If this file 404s, every custom token below silently disappears and the page falls
 * back to Tailwind's stock palette and spacing — readable, since css/style.css still sets
 * body colour and type, but wrong.
 *
 * Every value maps to a custom property in css/tokens.css. This file holds NO literal colours,
 * sizes, or font names — it only names them for Tailwind. Change values in tokens.css.
 *
 * The colours are written as `oklch(var(--x-raw) / <alpha-value>)` so Tailwind's alpha
 * modifiers compose: that is what makes `bg-paper/95` work on the sticky masthead.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        paper:        'oklch(var(--paper-raw) / <alpha-value>)',
        'paper-2':    'oklch(var(--paper-2-raw) / <alpha-value>)',
        'paper-3':    'oklch(var(--paper-3-raw) / <alpha-value>)',
        ink:          'oklch(var(--ink-raw) / <alpha-value>)',
        'ink-2':      'oklch(var(--ink-2-raw) / <alpha-value>)',
        muted:        'oklch(var(--muted-raw) / <alpha-value>)',
        neutral:      'oklch(var(--neutral-raw) / <alpha-value>)',
        rule:         'oklch(var(--rule-raw) / <alpha-value>)',
        'rule-2':     'oklch(var(--rule-2-raw) / <alpha-value>)',
        accent:       'oklch(var(--accent-raw) / <alpha-value>)',
        'accent-ink': 'oklch(var(--accent-ink-raw) / <alpha-value>)',
        focus:        'oklch(var(--focus-raw) / <alpha-value>)'
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body:    ['var(--font-body)'],
        mono:    ['var(--font-mono)']
      },
      fontSize: {
        xs:          ['var(--text-xs)',        { lineHeight: '1.45', letterSpacing: '0.12em' }],
        sm:          ['var(--text-sm)',        { lineHeight: '1.55' }],
        base:        ['var(--text-base)',      { lineHeight: '1.6'  }],
        md:          ['var(--text-md)',        { lineHeight: '1.5'  }],
        xl:          ['var(--text-xl)',        { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'display-s': ['var(--text-display-s)', { lineHeight: '1.05', letterSpacing: '-0.03em' }]
      },
      spacing: {
        '3xs': 'var(--space-3xs)', '2xs': 'var(--space-2xs)', xs: 'var(--space-xs)',
        sm:    'var(--space-sm)',  md:    'var(--space-md)',  lg: 'var(--space-lg)',
        xl:    'var(--space-xl)',  '2xl': 'var(--space-2xl)', '3xl': 'var(--space-3xl)',
        '4xl': 'var(--space-4xl)', gutter: 'var(--page-gutter)'
      },
      maxWidth: {
        page:    'var(--page-max)',
        measure: 'var(--measure)',
        prose:   'var(--measure-wide)'
      },
      borderWidth: { DEFAULT: 'var(--rule-hair)', thick: 'var(--rule-thick)' },
      borderRadius: { DEFAULT: 'var(--radius-flat)' },
      transitionTimingFunction: {
        out: 'var(--ease-out)', in: 'var(--ease-in)', 'in-out': 'var(--ease-in-out)'
      },
      transitionDuration: {
        micro: 'var(--dur-micro)', short: 'var(--dur-short)', long: 'var(--dur-long)'
      },
      zIndex: { base: 'var(--z-base)', raised: 'var(--z-raised)', sticky: 'var(--z-sticky)' }
    }
  }
}
