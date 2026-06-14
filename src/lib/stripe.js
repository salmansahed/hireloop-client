import "server-only";

import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const PLAN_PRICE_ID = {
  "seeker_pro": "price_1TgVC7QdcghXLA7ytViMtrIM",
  "seeker_premium": "price_1TgZDeQdcghXLA7yKFWKV0S2",
  "recruiter_enterprise": "price_1TgZFQQdcghXLA7yAqKnCdEm",
  "recruiter_growth": "price_1TgZEUQdcghXLA7yddpZfO2q",
};
