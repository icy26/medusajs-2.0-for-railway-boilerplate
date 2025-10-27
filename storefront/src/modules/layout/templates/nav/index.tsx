import { Suspense } from "react"

import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const regions = await listRegions().then((regions: StoreRegion[]) => regions)

  const colors = {
    reviveBeige: "#D1CCBB",
    reviveBeigeHover: "#BFB69F",
    reviveBg: "#000000",
  };

  const linkStyle: React.CSSProperties = {
    color: colors.reviveBeige,
    textDecoration: "none",
    padding: "0.5rem 1rem",
    borderRadius: "0.375rem",
    transition: "color 0.3s, background-color 0.3s",
    cursor: "pointer",
  };

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      <header className="relative h-16 mx-auto border-b duration-200 bg-black border-ui-border-base">
        <nav className="content-container txt-xsmall-plus text-ui-fg-subtle flex items-center justify-between w-full h-full text-small-regular">
          
          <div className="flex items-center h-full gap-6">
            <LocalizedClientLink
              href="/"
              className="uppercase font-bold text-[#D1CCBB] hover:text-[#BFB69F] transition-colors duration-300"
            >
              Home
            </LocalizedClientLink>

            <LocalizedClientLink
              href="/store"
              className="uppercase font-bold text-[#D1CCBB] hover:text-[#BFB69F] transition-colors duration-300"
            >
              Shop
            </LocalizedClientLink>

            <LocalizedClientLink
              href="/aboutus"
              className="uppercase font-bold text-[#D1CCBB] hover:text-[#BFB69F] transition-colors duration-300"
            >
              About Us
            </LocalizedClientLink>
          </div>

          {/* <div className="flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="txt-compact-xlarge-plus hover:text-ui-fg-base uppercase"
              data-testid="nav-store-link"
            >
              Revive
            </LocalizedClientLink>
          </div> */}

          <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="txt-compact-xlarge-plus uppercase font-bold text-[#D1CCBB]"
              data-testid="nav-store-link"
            >
              Revive
            </LocalizedClientLink>
          </div>

          <div className="flex items-center gap-x-6 h-full flex-1 basis-0 justify-end">

            {/* <div className="hidden small:flex items-center gap-x-6 h-full">
              <LocalizedClientLink
                className="hover:text-ui-fg-base"
                href="/account"
                data-testid="nav-account-link"
              >
                Account
              </LocalizedClientLink>
            </div> */}

            {/* <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-ui-fg-base flex gap-2"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense> */}

            <Suspense
              fallback={
                <LocalizedClientLink
                  className="flex gap-2 uppercase font-bold text-[#D1CCBB] hover:text-[#BFB69F] transition-colors duration-300"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <div className="text-[#D1CCBB] hover:text-[#BFB69F]">
                <CartButton />
              </div>
            </Suspense>

          </div>
        </nav>
      </header>
    </div>
  )
}


