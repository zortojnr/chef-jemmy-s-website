"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  // Hero slideshow images (ensure these exist in /public/images)
  const heroImages = [
    "/images/7.jpg",
    "/images/1.jpg",
  ];

  const [heroIndex, setHeroIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);
  const marqueeImages = [
    "/images/13.png", // Crispy Churros
    "/images/8.jpg",  // Tanghulu Candied Fruit Skewers
    "/images/11.jpg", // Crispy French Fries
    "/images/12.jpg", // Delicious Masa Cakes
    "/images/14.png", // Crispy Fried Fish
    "/images/10.jpg", // Moist Chocolate Cake
    "/images/9.jpg",  // Golden Corn Dogs
  ];

  const marqueeTitles = [
    "Crispy Churros",
    "Tanghulu Candied Fruit Skewers",
    "Crispy French Fries",
    "Delicious Masa Cakes",
    "Crispy Fried Fish",
    "Moist Chocolate Cake",
    "Golden Corn Dogs",
  ];

  // Define trending items inside component to access marqueeImages
  const trendingItems = marqueeTitles.map((title, i) => ({
    title,
    image: marqueeImages[i % marqueeImages.length],
  }));
  return (
    <div>
      {/* Hero Section */}
      <section className="section texture-bg">
        <div className="container-padded grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="heading text-4xl sm:text-5xl md:text-6xl mb-6"
            >
              Global Taste, Rooted in Africa
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-body text-lg sm:text-xl mb-8"
            >
              Experience premium flavors, authentic recipes, and culinary classes
              by Chef Jemmy from Jos, Nigeria.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex gap-4"
            >
              <Link href="/shop" className="btn btn-primary">Explore Shop</Link>
              <Link href="/classes" className="btn btn-accent">Watch Classes</Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full h-[360px] md:h-[480px] rounded-xl overflow-hidden shadow-xl"
          >
            {heroImages.map((src, i) => (
              <motion.div
                key={src}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: i === heroIndex ? 1 : 0 }}
                transition={{ duration: 0.8 }}
              >
                <Image
                  src={src}
                  alt="Chef Jemmy"
                  fill
                  priority={i === 0}
                  className="object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trending Recipes Marquee */}
      <section className="section">
        <div className="container-padded">
          {/* Combined image + caption marquee */}
          <div className="marquee-mask">
            <motion.div
              className="flex items-start gap-12"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 50, ease: "linear", repeat: Infinity }}
            >
              {[...trendingItems, ...trendingItems].map((item, idx) => (
                <div
                  key={`trend-${idx}`}
                  className="shrink-0 w-[240px] rounded-2xl bg-white p-3 shadow-sm ring-1 ring-[var(--color-gold)]/10"
                >
                  <div className="relative w-full h-[140px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="rounded-xl object-cover"
                      sizes="(max-width: 768px) 240px, 240px"
                    />
                  </div>
                  <p className="mt-3 font-heading text-[var(--color-cocoa)] text-base text-center leading-tight min-h-[40px] caption-2line">
                    {item.title}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="section">
        <div className="container-padded">
          <h2 className="heading text-3xl mb-4">Featured Dishes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {marqueeTitles.slice(0, 3).map((name, i) => (
              <motion.div
                key={`fd-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={marqueeImages[i]}
                    alt={name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-xl text-[var(--color-cocoa)]">{name}</h3>
                  <p className="font-body text-sm text-[var(--color-charcoal)]/80 mb-4">Chef’s trending special.</p>
                  <Link href="/recipes" className="text-[var(--color-tomato)] hover:underline">View Recipes</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Culinary Classes */}
      <section className="section">
        <div className="container-padded">
          <h2 className="heading text-3xl mb-4">Culinary Classes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Once you try this corn dog, you'll never buy again", src: "/videos/vid3.mp4" },
              { title: "No oven pizza recipe that will blow your mind", src: "/videos/vid1.mp4" },
              { title: "Unbelievable fried rice for guests - no stress at all", src: "/videos/vid2.mp4" },
            ].map((v, i) => (
              <motion.div
                key={`cl-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="relative h-64">
                  <video
                    src={v.src}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-xl text-[var(--color-cocoa)] text-center">{v.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-6">
            <a href="https://www.youtube.com/@ChefJemmy" target="_blank" rel="noreferrer" className="btn btn-accent animate-jump">Click Me</a>
          </div>
        </div>
      </section>

      {/* YouTube Highlight */}
      <section className="section">
        <div className="container-padded">
          <h2 className="heading text-3xl mb-4">YouTube Highlight</h2>
          <p className="font-body text-[var(--color-charcoal)] mb-4">Watch Chef Jemmy’s latest uploads and tutorials.</p>
          <div className="flex flex-wrap gap-4">
            <a
              href={process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL || "https://www.youtube.com/@ChefJemmy"}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Visit Channel
            </a>
            <Link href="/youtube" className="btn btn-accent">Explore YouTube Page</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// Removed duplicate global definitions to fix ReferenceError
// const marqueeTitles = [
//   "Crispy Churros",
//   "Tanghulu Candied Fruit Skewers",
//   "Crispy French Fries",
//   "Delicious Masa Cakes",
//   "Crispy Fried Fish",
//   "Moist Chocolate Cake",
//   "Golden Corn Dogs",
// ];
// const trendingItems = marqueeTitles.map((title, i) => ({
//   title,
//   image: marqueeImages[i % marqueeImages.length],
// }));
