import { Suspense } from "react"
import CartContent from "@/components/CartContent"

const CartPage = () => {
  return (
    <Suspense fallback={<div className="flex items-center justify-center mt-12">Loading...</div>}>
      <CartContent />
    </Suspense>
  )
}

export default CartPage