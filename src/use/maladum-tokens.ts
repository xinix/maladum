import { useTokens } from '@/store/tokens.ts'
import { useProducts } from '@/store/products.ts'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export function useMaladumTokens() {
    const { t } = useI18n()
    const tokens = useTokens()
    const products = useProducts()

    if (tokens.changed) {
        tokens.load(products.active).then()
    }

    const qSummary = computed(() =>
        tokens.q.length > 0
            ? `${t('search_results')}: <strong>${tokens.q}</strong>`
            : '',
    )

    const containerClass = computed(() => ({
        'with-q': tokens.q !== '',
    }))

    function onClear(ev: any) {
        tokens.setQ('')
        return ev
    }

    const items = computed(() => tokens.items)
    const loading = computed(() => tokens.loading)

    return { qSummary, containerClass, items, loading, onClear }
}
