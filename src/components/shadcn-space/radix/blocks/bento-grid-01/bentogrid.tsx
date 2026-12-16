import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const Bentogrid = () => {
  return (
    <section>
      <div className="py-11 md:py-20">
        <div className="max-w-7xl xl:px-16 lg:px-8 px-4 mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-4 items-center justify-center max-w-3xl mx-auto">
            <h2 className="text-center md:text-5xl text-3xl mx-auto font-medium underline">
              Everything your restaurant needs to run smoothly
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-5">
            {/* Card 1: Support / Helpdesk Animation */}
            <div className="lg:col-span-4 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border h-full flex flex-col">
                <div className="bg-muted rounded-t-xl py-8 px-9 relative">
                  <DotLottieReact
                    src="https://lottie.host/aa3f281b-d4ad-46dc-9bc0-d3679fc03dfc/O3RrDnlzRW.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-1.5 p-8 border-t border-border flex-1">
                  <h3 className="text-xl font-medium text-foreground">
                    24/7 Peak-Hour Support
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    Round-the-clock technical assistance for your front-of-house and kitchen staff, ensuring zero downtime during busy dinner rushes.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Wide Dashboard / UI Blocks Animation */}
            <div className="lg:col-span-8 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border h-full flex flex-col">
                <div className="bg-muted rounded-t-xl py-7 lg:px-30 px-6 relative">
                  <DotLottieReact
                    src="https://lottie.host/2c4976e8-163a-4961-bccc-82447f2bbb01/ttzGQ5fU3o.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-1.5 p-8 border-t border-border flex-1">
                  <h3 className="text-xl font-medium text-foreground">
                    Live Delivery Tracking &amp; Dispatch
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    Assign riders, monitor real-time GPS routes from kitchen to doorstep, and keep customers updated with accurate arrival times—all without third-party aggregator commissions.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: Layout / View Options Animation */}
            <div className="lg:col-span-4 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border h-full flex flex-col">
                <div className="p-8 bg-muted rounded-t-xl flex-1 flex items-center justify-center">
                  <DotLottieReact
                    src="https://lottie.host/ce7e92d0-baea-441f-bf39-7e608157165d/mTmZ4Xrv5z.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-1.5 p-8 border-t border-border">
                  <h3 className="text-xl font-medium text-foreground">
                    Flexible Payments & Instant Settlements
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    Accept cash on delivery, UPI, cards, and digital wallets seamlessly at checkout while tracking daily register payouts and revenue settlements in one place.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 4: Documents / Structured Records Animation */}
            <div className="lg:col-span-4 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border h-full flex flex-col">
                <div className="p-8 bg-muted rounded-t-xl flex-1 flex items-center justify-center">
                  <DotLottieReact
                    src="https://lottie.host/4e566c6b-0bc7-4466-bb30-630572e6661a/mz0ButD8pb.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-1.5 p-8 border-t border-border">
                  <h3 className="text-xl font-medium text-foreground">
                    Automated Billing &amp; Inventory Logs
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    Keep tax-compliant receipts, vendor purchase orders, recipe costing, and end-of-day shift reports organized and ready for export.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 5: Color / Theme Swatches Animation */}
            <div className="lg:col-span-4 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border h-full flex flex-col">
                <div className="p-8 bg-muted rounded-t-xl flex-1 flex items-center justify-center relative">
                  <DotLottieReact
                    src="https://lottie.host/a68937d9-8891-4180-bd94-f3a6ebba99e2/dYLl46C3Gd.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-1.5 p-8 border-t border-border">
                  <h3 className="text-xl font-medium text-foreground">
                    Manage From Anywhere, Stress-Free
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    Step away from the floor with confidence—monitor live sales, staff shifts, and multi-outlet performance remotely from your phone while daily operations run on autopilot.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bentogrid;
