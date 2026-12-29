import { ShoppingCart } from "lucide-react";

export function CartComingSoon() {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg bg-stone-100 px-3 py-2 text-sm font-medium text-stone-700">
      <ShoppingCart aria-hidden="true" className="size-4 shrink-0" />
      <span className="sr-only">Add to cart: </span>
      Coming soon
    </span>
  );
}
