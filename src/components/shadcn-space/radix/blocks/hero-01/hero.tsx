"use client";

import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import herobg from "@/assets/images/herobg.jpg"
import herodarkbg from '@/assets/images/herodarkbg.jpg'
import Header from "./header";

export type AvatarList = {
  image: string;
};

type HeroSectionProps = {
  avatarList: AvatarList[];
};

function HeroSection({ avatarList }: HeroSectionProps) {
  return (
    <section>
      <div className="w-full h-full relative"
        style={ { "--hero-bg": `url(${herobg})`, "--hero-bg-dark": `url(${herodarkbg})`, } as React.CSSProperties }>
      <div className={`bg-cover bg-center bg-no-repeat bg-[image:var(--hero-bg)]  dark:bg-[image:var(--hero-bg-dark)]`}>
        <Header navigationData={[
          {
            title: 'home',
            href: '/',
            isActive:true
          },
          {
            title: 'pricing',
            href: '/pricing',
            isActive:false
          },
          {
            title: 'login',
            href:'/login'
          },
          {
            title: 'register',
            href:'/register'
          }
        ]}/>
          <div className={`relative w-full pt-0 md:pt-20 pb-6 md:pb-10`}
        >

          <div className="container mx-auto relative z-10">
            <div className="flex flex-col max-w-5xl mx-auto gap-8">
              <div className="relative flex flex-col text-center items-center sm:gap-6 gap-4">
                <motion.h1
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  className="lg:text-8xl md:text-7xl text-5xl font-medium leading-14 md:leading-20 lg:leading-24"
                >
                  Helping Food Businesses to{" "}
                  <span
                    className={`italic tracking-tight`}
                  >
                    Reach beyond locality
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.1, ease: "easeInOut" }}
                  className="text-base font-normal max-w-2xl text-muted-foreground"
                >
                  At RMS we help food business owners to reach wast customer base beyound the neighbourhood, we help
                  business to grow and reach customer with conveniece, by providing door to door dilivery services and many more..
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
                className="flex items-center flex-col md:flex-row justify-center gap-8"
              >
                <Button className="relative text-sm cursor-pointer hover:bg-primary/80 font-medium rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden">
                  <span className="relative z-10 transition-all duration-500">
                    Get Started
                  </span>
                  <span className="absolute right-1 w-10 h-10 bg-background text-foreground rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </Button>
                <div className="flex items-center sm:gap-7 gap-3">
                  <ul className="avatar flex flex-row items-center">
                    {avatarList.map((avatar, index) => (
                      <li key={index} className="-mr-2 z-1 avatar-hover:ml-2">
                        <img
                          src={avatar.image}
                          alt="Avatar"
                          width={40}
                          height={40}
                          className="rounded-full border-2 border-white"
                        />
                      </li>
                    ))}
                  </ul>
                  <div className="gap-1 flex flex-col items-start">
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <img
                          key={index}
                          src="https://images.shadcnspace.com/assets/svgs/icon-star.svg"
                          alt="star"
                          className="h-4 w-4"
                        />
                      ))}
                    </div>
                    <p className="sm:text-sm text-xs font-normal text-muted-foreground">
                      Trusted by 1000+ food brands
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div></div>
    </section>
  );
}

export default HeroSection;
