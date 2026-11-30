// Central look and feel. Pages use plain Nuxt UI components, so changing a theme here restyles every page.
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'brand',
      neutral: 'zinc',
      error: 'alert',
      warning: 'gold',
      success: 'leaf',
    },

    card: {
      slots: {
        // a table inside a card drops its own surface, so there is no card-in-card look
        root: 'rounded-outer overflow-hidden [&_div:has(>table)]:rounded-none [&_div:has(>table)]:shadow-none [&_div:has(>table)]:ring-0',
        header: 'p-4 sm:px-5',
        body: 'p-4 sm:p-5',
        footer: 'p-4 sm:px-5',
        title: 'text-highlighted font-semibold tracking-tight',
      },
    },

    button: {
      slots: {
        base: 'active:scale-[0.98] transition-transform duration-150 pointer-coarse:min-h-11 pointer-coarse:min-w-11',
      },
      // primary buttons are ink, the cobalt accent stays for links and highlights
      compoundVariants: [
        {
          color: 'primary',
          variant: 'solid',
          class: 'bg-ink-primary text-accent-ink hover:bg-ink-primary/85 active:bg-ink-primary/85 disabled:bg-ink-primary aria-disabled:bg-ink-primary focus-visible:outline-ink-primary',
        },
      ],
    },

    input: { slots: { base: 'pointer-coarse:min-h-11' } },
    select: { slots: { base: 'pointer-coarse:min-h-11' } },
    selectMenu: { slots: { base: 'pointer-coarse:min-h-11' } },

    formField: {
      slots: {
        label: 'font-mono text-[11px] uppercase tracking-widest text-muted',
      },
    },

    badge: {
      slots: {
        base: 'font-medium',
      },
    },

    table: {
      slots: {
        root: 'border-y border-border-subtle bg-default',
        // calmer header row, comfortable body rows
        th: 'px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-widest text-muted text-start',
        td: 'px-4 py-3.5 text-sm text-default whitespace-nowrap tabular-nums',
        tbody: '[&>tr]:data-[selectable=true]:hover:bg-elevated/60 [&>tr]:data-[selectable=true]:cursor-pointer [&>tr]:data-[selectable=true]:active:bg-accented divide-y divide-default stagger-rows',
      },
    },

    modal: {
      slots: {
        overlay: 'bg-ink-primary/40',
        content: 'rounded-outer ring ring-border-strong',
      },
    },

    slideover: {
      slots: {
        overlay: 'bg-ink-primary/40',
        content: 'ring ring-border-strong',
      },
    },

    empty: {
      slots: {
        root: 'rounded-outer py-10',
        title: 'text-base',
      },
    },

    dashboardSidebar: {
      slots: {
        root: 'bg-default border-e border-default',
        header: 'px-5',
        body: 'px-0 py-4 gap-6',
        footer: 'px-3 py-3 border-t border-default',
      },
    },

    dashboardNavbar: {
      slots: {
        root: 'bg-default border-b border-default',
        title: 'text-base tracking-tight',
      },
    },

    dashboardPanel: {
      slots: {
        body: 'gap-5 sm:gap-6 p-4 sm:p-6 lg:p-8',
      },
    },

    navigationMenu: {
      slots: {
        label: 'text-[11px] uppercase tracking-wider text-dimmed font-medium px-2.5 pt-2 pb-1',
        link: 'rounded-outer',
      },
    },
  },
})
