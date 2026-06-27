---
name: Cart Drawer Architecture
description: How the slide-out cart drawer is wired up in Amara Beauty
---

## Rule
CartContext owns all drawer state (isCartOpen, openCart, closeCart). addToCart() automatically calls setIsCartOpen(true) so clicking "Add to Bag" anywhere on the site opens the drawer.

**Why:** Single source of truth for cart UI state; avoids prop drilling or a separate UIContext; makes "add → drawer opens" work everywhere automatically.

**How to apply:** Import useCart() and call openCart()/closeCart() anywhere. CartDrawer is mounted once in App.tsx inside CartProvider. Header bag icon is a <button onClick={openCart}> (not a Link).

## Key files
- CartContext.tsx — isCartOpen state + openCart/closeCart
- CartDrawer.tsx — the slide-out panel with shipping progress, promo code, cross-sell
- App.tsx — <CartDrawer /> placed after <WouterRouter> but inside CartProvider/TooltipProvider
- Header.tsx — bag icon is now a <button onClick={openCart}> not a Link
