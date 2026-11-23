import { ArrowRight, Sparkles } from 'lucide-react'
import { Logo } from '#/components/ui/logo'

const highlights = [
  'Manage products and pricing in one place.',
  'Curate seasonal collections for the storefront.',
  'Keep store details, delivery notes and socials current.',
]

export function LoginBrandPanel() {
  return (
    <aside className="relative hidden overflow-hidden bg-primary lg:flex lg:flex-col lg:justify-between">
      <div className="absolute inset-0">
        <img
          src="/products/evening-clutch-1.webp"
          alt=""
          className="size-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/75 to-primary-strong/95" />
      </div>

      <div className="relative z-10 p-10 xl:p-14">
        <Logo inverted />
      </div>

      <div className="relative z-10 p-10 xl:p-14">
        {/* <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-accent backdrop-blur">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Admin console
        </span> */}
        <h1 className="mt-6 max-w-md font-display text-4xl leading-[1.08] text-white xl:text-5xl">
          The LUXORA edit, behind the scenes.
        </h1>
        <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
          A calm, considered workspace for the pieces, collections and details
          that make the storefront feel like LUXORA.
        </p>

        <ul className="mt-8 space-y-3">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-6 text-white/80"
            >
              <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                <ArrowRight aria-hidden="true" className="size-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 border-t border-white/10 p-10 xl:p-14">
        <p className="text-xs leading-6 text-white/50">
          LUXORA Admin is for authorised store owners and administrators only.
        </p>
      </div>
    </aside>
  )
}
