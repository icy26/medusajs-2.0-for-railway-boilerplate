import Link from "next/link"
import { clx } from "@medusajs/ui";

// const ProductSwitcher = ({ currentHandle }: { currentHandle: string }) => {
//   const products = [
//     { title: "Comfort+", handle: "comfort" },
//     { title: "Ergo+", handle: "ergo" },
//   ];

//   return (
//     <div className="flex gap-4 my-4">
//       {products.map((p) => (
//         <Link
//           key={p.handle}
//           href={`/products/${p.handle}`}
//           className={`px-4 py-2 border rounded ${
//             currentHandle === p.handle ? "bg-ui-primary text-white" : "bg-white text-black"
//           }`}
//         >
//           {p.title}
//         </Link>
//       ))}
//     </div>
//   );
// };

const ProductSwitcher = ({ currentHandle }: { currentHandle: string }) => {
  const products = [
    { title: "Comfort+", handle: "comfort" },
    { title: "Ergo+", handle: "ergo" },
  ];

  return (
    <div className="flex flex-col gap-y-3">
      <span className="text-sm">Select Product Type</span>
      <div className="flex flex-wrap justify-between gap-2">
        {products.map((p) => (
          <Link
            key={p.handle}
            href={`/products/${p.handle}`}
            className={clx(
              "border-ui-border-base bg-ui-bg-subtle border text-small-regular h-10 rounded-rounded p-2 flex-1 text-center",
              {
                "border-ui-border-interactive": currentHandle === p.handle,
                "hover:shadow-elevation-card-rest transition-shadow ease-in-out duration-150": currentHandle !== p.handle,
              }
            )}
          >
            {p.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductSwitcher;