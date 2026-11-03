
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const Bentogrid = () => {
  return (
    <section>
      <div className="py-11 md:py-20">
        <div className="max-w-7xl xl:px-16 lg:px-8 px-4 mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-4 items-center justify-center max-w-3xl mx-auto">
            <h2 className="text-center md:text-5xl text-3xl mx-auto font-medium underline">
              All we provide to you
            </h2>
          </div>
          <div className="grid grid-cols-12 gap-5">
            <div className="lg:col-span-4 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border">
                <div className="bg-muted rounded-t-xl py-8 px-9 relative">
                  <DotLottieReact
                    src="https://lottie.host/aa3f281b-d4ad-46dc-9bc0-d3679fc03dfc/O3RrDnlzRW.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-0.5 p-8 border-t border-border">
                  <h3 className="text-xl font-medium text-foreground">
                    24X7 Customer Support
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    We are available with you all the time with our helping customer services, so that you focus on you business not problems
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-8 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border">
                <div className="bg-muted rounded-t-xl py-7 lg:px-30 px-6 relative">
                  <DotLottieReact
                    src="https://lottie.host/2c4976e8-163a-4961-bccc-82447f2bbb01/ttzGQ5fU3o.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-0.5 p-8 border-t border-border">
                  <h3 className="text-xl font-medium text-foreground">
                    Beautifully crafted ui blocks
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    Build powerful dashboards in no time with per-built Tailwind components and layouts. Whether you're creating admin panels, analytics dashboards, or SaaS back-ends.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border h-full flex flex-col">
                <div className="p-8 bg-muted rounded-t-xl flex-1 flex items-center justify-center">
                  <DotLottieReact
                    src="https://lottie.host/ce7e92d0-baea-441f-bf39-7e608157165d/mTmZ4Xrv5z.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-0.5 p-8 border-t border-border">
                  <h3 className="text-xl font-medium text-foreground">
                    Multiple layout options
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    We have LTR and RTL options along with different layout
                    options as well.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border h-full flex flex-col">
                <div className="p-8 bg-muted rounded-t-xl flex-1 flex items-center justify-center">
                  <DotLottieReact
                    src="https://lottie.host/4e566c6b-0bc7-4466-bb30-630572e6661a/mz0ButD8pb.lottie"
                    loop
                    autoplay
                    />
                </div>
                <div className="flex flex-col gap-0.5 p-8 border-t border-border">
                  <h3 className="text-xl font-medium text-foreground">
                    Well documented
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    A well-structured and easy-to-follow documentation for your
                    project.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 col-span-12 overflow-hidden">
              <div className="rounded-xl border border-border h-full flex flex-col">
                <div className="p-8 bg-muted rounded-t-xl flex-1 flex items-center justify-center relative">
                  <DotLottieReact
                    src="https://lottie.host/a68937d9-8891-4180-bd94-f3a6ebba99e2/dYLl46C3Gd.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div className="flex flex-col gap-0.5 p-8 border-t border-border">
                  <h3 className="text-xl font-medium text-foreground">
                    Multiple color options
                  </h3>
                  <p className="text-base font-normal text-muted-foreground">
                    Unlimited color options to match with your brand instantly
                    and easily.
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
