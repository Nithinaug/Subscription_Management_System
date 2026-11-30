// Keeps a list filter in the address bar so refresh and the back button keep the same view.
export function useUrlState<T extends string | number>(key: string, fallback: T) {
  const route = useRoute()
  const router = useRouter()
  const raw = route.query[key]
  const state = ref(typeof fallback === 'number' ? Number(raw) || fallback : String(raw ?? fallback)) as Ref<T extends string ? string : number>

  watch(state, (value) => {
    const empty = value === fallback || value === ''
    router.replace({ query: { ...route.query, [key]: empty ? undefined : String(value) } })
  })
  return state
}
