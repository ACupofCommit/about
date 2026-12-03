import type { Metadata } from "next"
import { Footer } from "@/components/Footer"
import { PageHeader } from "@/components/PageHeader"
import { alternates, getDictionary, localePath, type Locale } from "@/lib/i18n"
import { privacy } from "@/lib/privacy"

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = getDictionary(locale)
  const title = `${privacy[locale].title} | ${t.siteName}`
  const description = privacy[locale].intro
  return {
    title,
    description,
    alternates: alternates(locale, "/privacy"),
    openGraph: { title, description, url: localePath(locale, "/privacy") },
  }
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params
  const p = privacy[locale]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col">
      <PageHeader locale={locale} />
      <main className="container mx-auto max-w-3xl px-4 py-8 flex-grow">
        <h1 className="text-3xl font-bold mb-4">{p.title}</h1>
        <p className="text-gray-700 dark:text-gray-300">{p.intro}</p>
        {p.sections.map((section) => (
          <section key={section.title} className="mt-8">
            <h2 className="text-xl font-bold mb-2">{section.title}</h2>
            <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
              {section.items.map((item) => (
                <li key={item.text}>
                  {item.text}
                  {item.link && (
                    <>
                      {" "}
                      <a href={item.link.href} className="underline underline-offset-4">
                        {item.link.label}
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-8 text-sm text-gray-600 dark:text-gray-400">{p.effective}</p>
      </main>
      <Footer locale={locale} />
    </div>
  )
}
