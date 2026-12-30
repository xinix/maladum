import { createI18n } from 'vue-i18n'
import { getUserLanguage } from '@/helpers/local-storage'
import en from '@/locales/en.json'
import nl from '@/locales/nl.json'
import fr from '@/locales/fr.json'
import de from '@/locales/de.json'
import es from '@/locales/es.json'
import it from '@/locales/it.json'

const locale = getUserLanguage()

const i18n = createI18n({
    locale: locale == null ? 'en' : locale,
    messages: { en, nl, fr, de, es, it },
    fallbackLocale: 'en',
    fallbackWarn: false,
    warnHtmlInMessage: 'off',
    warnHtmlMessage: 'off',
})

export default i18n
