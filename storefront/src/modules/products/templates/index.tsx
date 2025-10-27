import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductReviews from "@modules/products/components/product-reviews"
import ProductSwitcher from "@modules/products/components/product-switcher"

import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import ProductActionsWrapper from "./product-actions-wrapper"
import { HttpTypes } from "@medusajs/types"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}


const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <>
      <div
        className="content-container flex flex-col small:flex-row small:items-start py-6 relative gap-x-12"
        data-testid="product-container"
      >
        <div className="w-full small:w-2/3">
          <div
            className="relative border-2 border-red-500"
            style={{ height: "72vh" }}
          >
            <ImageGallery images={product?.images || []} />
          </div>
        
          <ProductTabs product={product} />
        </div>

        <div className="flex flex-col small:sticky-top small:top-48 small:py-0 small:w-1/3 w-full py-8 gap-y-12">
          <ProductInfo product={product} />
          <ProductSwitcher currentHandle={product.handle} />
          <ProductOnboardingCta />
          <Suspense
            fallback={
              <ProductActions
                disabled={true}
                product={product}
                region={region}
              />
            }
          >
            <ProductActionsWrapper id={product.id} region={region} />
          </Suspense>
        </div>
      </div>
    </>
  )
}

export default ProductTemplate
