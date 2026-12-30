import { heroData } from "@/data/homepage";

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-01",
    image: heroData.image,
    alt: "Illustrative madarsa campus",
  },
  {
    id: "slide-02",
    image: "/images/banners/hero-banner-02.png",
    alt: "Illustrative Islamic education classroom",
  },
  {
    id: "slide-03",
    image: "/images/banners/hero-banner-03.png",
    alt: "Illustrative madarsa library",
  },
];

export default heroSlides;