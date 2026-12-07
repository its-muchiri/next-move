"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { routes, primaryNavigation, isActivePath } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { duration, ease, stagger } from "@/animations/transitions";
import { cn } from "@/lib/utils";
import { NavigationLink } from "./navigation-link";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

/**
 * Full-screen sheet built on Radix Dialog (focus trap, Esc, scroll lock,
 * aria-modal) with Motion for the open/close choreography.
 */
export function MobileNavigation({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-md text-cream-50 transition-colors hover:bg-white/10",
          className,
        )}
        aria-label="Open menu"
      >
        <Menu className="size-5" aria-hidden />
      </Dialog.Trigger>

      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[60] bg-royal-900/40 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.fast }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <motion.div
                className="surface-dark fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col overflow-y-auto px-6 pb-8"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%", transition: { duration: duration.fast, ease: ease.in } }}
                transition={{ duration: duration.base, ease: ease.outExpo }}
              >
                <div className="flex h-18 items-center justify-between">
                  <Logo />
                  <Dialog.Close
                    className="inline-flex size-11 items-center justify-center rounded-md text-cream-50 hover:bg-white/10"
                    aria-label="Close menu"
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
                <Dialog.Title className="sr-only">Site navigation</Dialog.Title>
                <Dialog.Description className="sr-only">Pages of the Next Move website</Dialog.Description>

                <motion.ul
                  className="mt-6 flex flex-col border-t border-border"
                  initial="hidden"
                  animate="visible"
                  variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger.items * 0.6, delayChildren: 0.12 } } }}
                >
                  {primaryNavigation.map((key, i) => {
                    const { href, label } = routes[key];
                    const active = isActivePath(pathname, href);
                    return (
                      <motion.li
                        key={key}
                        className="border-b border-border"
                        variants={{
                          hidden: { opacity: 0, x: 24 },
                          visible: { opacity: 1, x: 0, transition: { duration: duration.base, ease: ease.outExpo } },
                        }}
                      >
                        <NavigationLink
                          href={href}
                          trackActive
                          onClick={close}
                          className={cn(
                            "flex items-baseline justify-between py-4 font-serif text-[1.75rem] leading-none transition-colors",
                            active ? "text-cream-50" : "text-cream-200/80 hover:text-cream-50",
                          )}
                        >
                          {label}
                          <span className={cn("notation text-xs", active ? "text-ember-500" : "text-cream-200/40")}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </NavigationLink>
                      </motion.li>
                    );
                  })}
                </motion.ul>

                <div className="mt-auto pt-10">
                  <ButtonLink href={siteConfig.primaryCta.href} size="lg" className="w-full" withArrow onClick={close}>
                    {siteConfig.primaryCta.label}
                  </ButtonLink>
                  <p className="eyebrow mt-6 text-center text-cream-200/50">{siteConfig.tagline}</p>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
