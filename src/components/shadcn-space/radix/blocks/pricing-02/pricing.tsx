"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Check, Flame } from "lucide-react";
import { motion, type Variants } from "motion/react";
import laravelAuthApi from "@/lib/authApi";
import { StartPayment } from "@/utils/Subscription";
import VerifyLoader from "@/components/loader-ui/VerfiyLoader";
import { useUserStore } from "@/store/userStore";

type PricingPlan = {
  plan_name: string;
  plan_descp: string;
  plan_price: number;
  plan_feature: string[];
  plan_recommended: boolean;
};

const pricingData: PricingPlan[] = [
  {
    plan_name: "Free",
    plan_descp:
      "Make your restaurant reachable by our vast user base without any cost",
    plan_price: 0,
    plan_feature: [
      "Register up to 2 restaurants",
      "View your restaurant performance with our interactive dashboard",
      "24X7 support from team",
      "Work with your ease",
      "Visibility range 15KM",
    ],
    plan_recommended: false,
  },
  {
    plan_name: "Pro",
    plan_descp:
      "Scale with confidence with advanced tools, lower commissions, and priority reach",
    plan_price: 3800,
    plan_feature: [
      "Register up to 30 restaurants",
      "Add up to 3 employees to each restaurant",
      "10% less commission on orders",
      "1 ad for one of your restaurants shown to 50 users for free",
      "24X7 customer support",
    ],
    plan_recommended: true,
  },
  {
    plan_name: "Enterprise",
    plan_descp:
      "Reach our vast user base across multiple restaurants and franchises",
    plan_price: 15000,
    plan_feature: [
      "Add up to 10,000 restaurants",
      "Add up to 2 franchises",
      "Add up to 30 users in a restaurant and 200 in a franchise",
      "20 free ads with reach to 100 users / month",
      "12% delivery cost discount",
      "24X7 dedicated customer support",
    ],
    plan_recommended: false,
  },
];

const Pricing = () => {
  const navigate = useNavigate();
  const user = useUserStore((state) => state.user);
  const [show, setShow] = useState(false);
  const [showText, setShowText] = useState("");
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const activeSubscription =
    user?.subscription?.subscription?.subscription?.toLowerCase() ?? null;
  const isPaidPlan = Boolean(
    activeSubscription && activeSubscription !== "free"
  );

  // Redirect only if user is subscribed to a paid plan; allow Free plan users to stay and upgrade
  useEffect(() => {
    if (isPaidPlan) {
      navigate("/dashboard/restaurant", { replace: true });
    }
  }, [isPaidPlan, navigate]);

  const handleSubscribe = async (plan: PricingPlan) => {
    if (loadingPlan) return;
    setLoadingPlan(plan.plan_name);

    try {
      const response = await laravelAuthApi.get("/subscribe", {
        params: { plan: plan.plan_name.toLowerCase() },
      });

      const data = response.data as {
        order_id?: string;
        subscribed?: boolean;
        success?: boolean;
      };

      if (plan.plan_price === 0 || data.subscribed || !data.order_id) {
        navigate("/dashboard/restaurant", { replace: true });
        return;
      }

      await StartPayment(
        import.meta.env.VITE_RAZORPAY_API_KEY,
        plan.plan_price,
        "INR",
        plan.plan_name,
        data.order_id,
        setShowText,
        setShow
      );
    } catch (error) {
      console.error("Subscription error:", error);
    } finally {
      setLoadingPlan(null);
    }
  };

  const pricingCardVariants: Variants = {
    hidden: {
      opacity: 0,
      x: -60,
    },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.25,
        duration: 0.6,
        ease: "easeInOut",
      },
    }),
  };

  return (
    <section className="bg-background py-10 lg:py-0">
      <div className="max-w-7xl mx-auto px-4 xl:px-16 lg:py-20 sm:py-16 py-8">
        <div className="flex flex-col gap-8 md:gap-12 items-center justify-center w-full">
          {/* Heading */}
          <div className="flex flex-col gap-4 justify-center items-center">
            <Badge
              variant={"outline"}
              className="py-1 px-3 text-sm font-normal leading-5 w-fit h-7"
            >
              Pricing
            </Badge>
            <div className="max-w-3xs sm:max-w-md mx-auto text-center">
              <h2 className="text-foreground text-3xl sm:text-5xl font-medium">
                Pick the plan that fits your start-up
              </h2>
            </div>
          </div>

          {/* Cards */}
          <div className="flex flex-col lg:flex-row gap-6 items-stretch h-full w-full">
            {pricingData.map((plan: PricingPlan, index: number) => {
              const isFeatured = plan.plan_recommended;
              const isLoading = loadingPlan === plan.plan_name;
              const isCurrentPlan =
                activeSubscription === plan.plan_name.toLowerCase();

              return (
                <motion.div
                  key={plan.plan_name}
                  variants={pricingCardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={index}
                  className={cn(
                    "relative flex-1 flex flex-col w-full",
                    isFeatured && "z-10 scale-102"
                  )}
                >
                  {/* GRADIENT BORDER */}
                  {isFeatured && (
                    <div className="absolute -inset-0.5 rounded-2xl overflow-hidden">
                      <div className="absolute -inset-full blur-xs animate-spin [animation-duration:2s] bg-conic from-blue-500 via-red-500 to-teal-400" />
                      <div className="absolute inset-0.5 rounded-2xl bg-card" />
                    </div>
                  )}

                  {/* CARD */}
                  <Card
                    className={cn(
                      "relative flex-1 flex flex-col rounded-2xl p-8 gap-8",
                      isFeatured ? "border-0 ring-0" : "border border-border"
                    )}
                  >
                    <CardHeader className="p-0">
                      <div className="flex flex-col gap-3 self-stretch">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-2xl font-medium text-primary">
                            {plan.plan_name}
                          </CardTitle>
                          {isFeatured && (
                            <Badge className="py-1 px-3 text-sm font-medium leading-5 w-fit h-7 flex items-center gap-1.5 [&>svg]:size-4!">
                              <Flame size={16} /> Recommend
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-base font-normal max-w-2x">
                          {plan.plan_descp}
                        </CardDescription>
                      </div>
                    </CardHeader>

                    <CardContent className="flex flex-col flex-1 gap-8 p-0">
                      <div className="flex items-baseline gap-1">
                        <span className="text-foreground text-4xl sm:text-5xl font-medium">
                          ₹{plan.plan_price}
                        </span>
                        <span className="text-muted-foreground text-base font-normal">
                          /month
                        </span>
                      </div>

                      <Separator orientation="horizontal" />

                      <ul className="flex flex-col gap-4 flex-1">
                        {plan.plan_feature.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-3 text-base font-normal text-muted-foreground"
                          >
                            <Check className="size-4 text-primary shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <Button
                        className="w-full h-12 cursor-pointer"
                        variant={isFeatured ? "default" : "outline"}
                        disabled={Boolean(loadingPlan) || isCurrentPlan}
                        onClick={() => handleSubscribe(plan)}
                      >
                        {isCurrentPlan
                          ? "Current Plan"
                          : isLoading
                            ? "Processing..."
                            : "Get started"}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
      <VerifyLoader show={show} displayText={showText} />
    </section>
  );
};

export default Pricing;
