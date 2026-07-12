import { Router, type IRouter } from "express";
  import healthRouter from "./health";
  import productsRouter from "./products";
  import ordersRouter from "./orders";
  import cartRouter from "./cart";
  import authRouter from "./auth";
  import adminRouter from "./admin";
  import reviewsRouter from "./reviews";
  import wishlistRouter from "./wishlist";
  import couponsRouter from "./coupons";

  const router: IRouter = Router();
  router.use(healthRouter);
  router.use("/products", productsRouter);
  router.use("/orders", ordersRouter);
  router.use("/cart", cartRouter);
  router.use("/auth", authRouter);
  router.use("/admin", adminRouter);
  router.use("/reviews", reviewsRouter);
  router.use("/wishlist", wishlistRouter);
  router.use("/coupons", couponsRouter);

  export default router;