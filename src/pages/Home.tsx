import Bentogrid from "@/components/shadcn-space/radix/blocks/bento-grid-01/bentogrid";
import Footer from "@/components/shadcn-space/radix/blocks/footer-01/footer";
import BrandSlider from "@/components/shadcn-space/radix/blocks/hero-01/brand-slider";
import Header from "@/components/shadcn-space/radix/blocks/hero-01/header";
import HeroSection from "@/components/shadcn-space/radix/blocks/hero-01/hero";

export default function Home() {
  return (
    <>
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
      <HeroSection avatarList={[{ image: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/McDonald%27s_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original' }, { image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Burger_King_logo_%281999%E2%80%932020%29.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" }, { image: "https://upload.wikimedia.org/wikipedia/commons/7/74/Dominos_pizza_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" }]} />
      <BrandSlider brandList={[{
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/McDonald%27s_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
        name: "MC Donalds",
        lightimg:'https://upload.wikimedia.org/wikipedia/commons/4/4b/McDonald%27s_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
      }, {
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Burger_King_logo_%281999%E2%80%932020%29.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
        name: "Bureger King",
        lightimg: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Burger_King_logo_%281999%E2%80%932020%29.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
        },
        {
          image: "https://upload.wikimedia.org/wikipedia/commons/7/74/Dominos_pizza_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
          name: "Pizza Hut",
          lightimg:"https://upload.wikimedia.org/wikipedia/commons/7/74/Dominos_pizza_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
        }]} />
      <Bentogrid/>

      <Footer />
    </>
  )
}
