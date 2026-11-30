<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

interface NavItem { label: string, icon: string, to: string, exact?: boolean, badge?: number }
interface NavGroup { label: string, items: NavItem[] }

const auth = useAuthStore()
const colorMode = useColorMode()
const cart = useCartStore()

// quotations waiting for the customer's answer; the same data key as the My quotations page, so it is fetched once
const api = useApi()
const quotations = auth.user?.role === 'CUSTOMER'
  ? useLazyAsyncData('portal-quotations', () => api<{ data: { status: string }[] }>('/portal/subscriptions').then((res) => res.data), {
      default: () => [] as { status: string }[],
    })
  : null
const waitingQuotations = computed(() => quotations?.data.value.filter((s) => s.status === 'QUOTATION').length ?? 0)

const adminGroups: NavGroup[] = [
  { label: 'Admin', items: [{ label: 'Overview', icon: 'i-lucide-layout-dashboard', to: '/admin', exact: true }] },
  {
    label: 'Catalog',
    items: [
      { label: 'Products', icon: 'i-lucide-package', to: '/admin/products' },
      { label: 'Plans', icon: 'i-lucide-calendar-sync', to: '/admin/plans' },
      { label: 'Templates', icon: 'i-lucide-file-text', to: '/admin/templates' },
    ],
  },
  {
    label: 'Pricing rules',
    items: [
      { label: 'Taxes', icon: 'i-lucide-percent', to: '/admin/taxes' },
      { label: 'Discounts', icon: 'i-lucide-tag', to: '/admin/discounts' },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Users', icon: 'i-lucide-users', to: '/admin/users' },
      { label: 'Audit log', icon: 'i-lucide-scroll-text', to: '/admin/audit' },
    ],
  },
]

const staffGroups: NavGroup[] = [
  {
    label: 'Operations',
    items: [
      { label: 'Dashboard', icon: 'i-lucide-chart-line', to: '/staff', exact: true },
      { label: 'Subscriptions', icon: 'i-lucide-repeat', to: '/staff/subscriptions' },
      { label: 'Invoices', icon: 'i-lucide-receipt', to: '/staff/invoices' },
      { label: 'Payments', icon: 'i-lucide-wallet', to: '/staff/payments' },
      { label: 'Requests', icon: 'i-lucide-inbox', to: '/staff/requests' },
      { label: 'Customers', icon: 'i-lucide-contact', to: '/staff/customers' },
    ],
  },
]

const portalGroups = computed<NavGroup[]>(() => [
  {
    label: 'Account',
    items: [
      { label: 'My subscriptions', icon: 'i-lucide-repeat', to: '/portal', exact: true },
      { label: 'My invoices', icon: 'i-lucide-receipt', to: '/portal/invoices' },
      { label: 'Shop', icon: 'i-lucide-store', to: '/portal/shop' },
      { label: 'My quotations', icon: 'i-lucide-file-text', to: '/portal/quotations', badge: waitingQuotations.value || undefined },
      { label: 'My cart', icon: 'i-lucide-shopping-cart', to: '/portal/cart', badge: cart.count || undefined },
    ],
  },
])

const groups = computed(() => {
  if (auth.user?.role === 'ADMIN') return [...adminGroups, ...staffGroups]
  if (auth.user?.role === 'STAFF') return staffGroups
  return portalGroups.value
})

function linkClass(active: boolean, collapsed: boolean) {
  const base = collapsed ? 'justify-center px-0' : 'px-5'
  const state = active
    ? 'font-medium text-ink-primary before:opacity-100'
    : 'text-ink-muted hover:text-ink-primary active:before:bg-accented'
  return `relative isolate flex min-h-11 items-center gap-3 py-2.5 text-sm before:absolute before:inset-0 before:-z-10 before:bg-subtle before:opacity-0 before:transition-opacity hover:before:opacity-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${base} ${state}`
}

// one bar slides to whichever link is active, instead of each link drawing its own
const nav = ref<HTMLElement>()
const route = useRoute()
const bar = reactive({ y: 0, h: 0, show: false, ready: false })
let observer: ResizeObserver | undefined

async function moveBar() {
  await nextTick()
  const link = nav.value?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!link || !nav.value) {
    bar.show = false
    return
  }
  bar.y = link.getBoundingClientRect().top - nav.value.getBoundingClientRect().top
  bar.h = link.offsetHeight
  bar.show = true
  // no slide on the first placement, only on later moves
  requestAnimationFrame(() => (bar.ready = true))
}

watch(() => route.path, moveBar)
onMounted(() => {
  moveBar()
  if (nav.value) {
    observer = new ResizeObserver(moveBar)
    observer.observe(nav.value)
  }
})
onBeforeUnmount(() => observer?.disconnect())

const roleLabel = computed(() => {
  const role = auth.user?.role ?? ''
  return role.charAt(0) + role.slice(1).toLowerCase()
})

const menu = computed<DropdownMenuItem[][]>(() => [
  [{ label: auth.user?.name, description: auth.user?.email, type: 'label' }],
  [
    { label: 'Light', icon: 'i-lucide-sun', type: 'checkbox', checked: colorMode.preference === 'light', onSelect: (e) => { e.preventDefault(); colorMode.preference = 'light' } },
    { label: 'Dark', icon: 'i-lucide-moon', type: 'checkbox', checked: colorMode.preference === 'dark', onSelect: (e) => { e.preventDefault(); colorMode.preference = 'dark' } },
    { label: 'System', icon: 'i-lucide-monitor', type: 'checkbox', checked: colorMode.preference === 'system', onSelect: (e) => { e.preventDefault(); colorMode.preference = 'system' } },
  ],
  [{ label: 'Log out', icon: 'i-lucide-log-out', color: 'error', onSelect: () => auth.logout() }],
])
</script>

<template>
  <UDashboardSidebar collapsible>
    <template #header="{ collapsed }">
      <NuxtLink :to="auth.homePath" class="flex items-center" aria-label="Brightloop home">
        <BrandLogo :wordmark="!collapsed" />
      </NuxtLink>
    </template>

    <template #default="{ collapsed }">
      <nav ref="nav" class="relative flex flex-col gap-7" aria-label="Main">
        <span
          class="pointer-events-none absolute left-0 top-0 w-1 bg-accent-spark"
          :class="bar.ready ? 'transition-[transform,opacity] duration-200' : ''"
          :style="{ height: `${bar.h}px`, transform: `translateY(${bar.y}px)`, opacity: bar.show ? 1 : 0 }"
          aria-hidden="true"
        />
        <div v-for="group in groups" :key="group.label">
          <p v-if="!collapsed" class="px-5 pb-2 font-mono text-[11px] uppercase tracking-widest text-dimmed">{{ group.label }}</p>
          <hr v-else class="mx-3 mb-2 border-border-subtle">
          <ul>
            <li v-for="item in group.items" :key="item.to">
              <NuxtLink v-slot="{ href, navigate, isActive, isExactActive }" :to="item.to" custom>
                <UTooltip :text="item.label" :disabled="!collapsed" :content="{ side: 'right' }">
                  <a
                    :href="href"
                    :aria-current="(item.exact ? isExactActive : isActive) ? 'page' : undefined"
                    :aria-label="collapsed ? item.label : undefined"
                    :class="linkClass(item.exact ? isExactActive : isActive, collapsed)"
                    @click="navigate"
                  >
                    <UIcon :name="item.icon" class="size-4 shrink-0" />
                    <span v-if="!collapsed" class="flex-1 truncate">{{ item.label }}</span>
                    <span v-if="item.badge && !collapsed" class="font-mono text-xs tabular-nums">{{ item.badge }}</span>
                  </a>
                </UTooltip>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </nav>
    </template>

    <template #footer="{ collapsed }">
      <div class="w-full space-y-2">
        <UDashboardSidebarCollapse class="w-full" :class="{ 'justify-center': collapsed }" color="neutral" variant="ghost" />
        <UDropdownMenu
          :items="menu"
          :content="{ align: 'start', side: collapsed ? 'right' : 'top', collisionPadding: 12 }"
          :ui="{ content: 'w-60' }"
        >
          <button
            type="button"
            class="flex w-full items-center gap-2.5 rounded-outer p-2 text-left hover:bg-subtle data-[state=open]:bg-subtle focus-visible:outline-2 focus-visible:outline-primary"
            :class="{ 'justify-center': collapsed }"
            aria-label="Account menu"
          >
            <UAvatar :alt="auth.user?.name" size="sm" />
            <template v-if="!collapsed">
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium text-ink-primary">{{ auth.user?.name }}</p>
                <p class="truncate font-mono text-[11px] uppercase tracking-widest text-ink-muted">{{ roleLabel }}</p>
              </div>
              <UIcon name="i-lucide-chevrons-up-down" class="size-4 shrink-0 text-dimmed" />
            </template>
          </button>
        </UDropdownMenu>
      </div>
    </template>
  </UDashboardSidebar>
</template>
