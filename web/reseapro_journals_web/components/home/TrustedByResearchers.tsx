"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Card } from "@/assets/cards";

const firstRatingIcons = [
  "/testimonials/rating-one-star-1.svg",
  "/testimonials/rating-one-star-2.svg",
  "/testimonials/rating-one-star-3.svg",
  "/testimonials/rating-one-star-4.svg",
  "/testimonials/rating-one-star-5.svg",
];

const secondRatingIcons = [
  "/testimonials/rating-two-star-1.svg",
  "/testimonials/rating-two-star-2.svg",
  "/testimonials/rating-two-star-3.svg",
  "/testimonials/rating-two-star-4.svg",
  "/testimonials/rating-two-star-5.svg",
];

const testimonials = [
  {
    authorImage: "/testimonials/author-one.png",
    rating: 3,
    ratingIcons: firstRatingIcons,
    dividerImage: "/testimonials/divider-primary.svg",
  },
  {
    authorImage: "/testimonials/author-two.png",
    rating: 5,
    ratingIcons: secondRatingIcons,
    dividerImage: "/testimonials/divider-primary.svg",
  },
  {
    authorImage: "/testimonials/author-two.png",
    rating: 2,
    ratingImage: "/testimonials/rating-three.svg",
    dividerImage: "/testimonials/divider-secondary.svg",
  },
  {
    authorImage: "/testimonials/author-one.png",
    rating: 3,
    ratingIcons: firstRatingIcons,
    dividerImage: "/testimonials/divider-primary.svg",
  },
  {
    authorImage: "/testimonials/author-two.png",
    rating: 5,
    ratingIcons: secondRatingIcons,
    dividerImage: "/testimonials/divider-primary.svg",
  },
];

function getVisibleTestimonialCount() {
  if (window.innerWidth <= 767) return 1;
  if (window.innerWidth <= 1279) return 2;
  return 3;
}

export default function TrustedByResearchers() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    function updateVisibleCount() {
      const nextCount = getVisibleTestimonialCount();
      setVisibleCount(nextCount);
      setActiveIndex((current) => Math.min(current, testimonials.length - nextCount));
    }

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  function updateActiveIndex() {
    const grid = gridRef.current;
    if (!grid) return;

    const gridLeft = grid.getBoundingClientRect().left;
    let nextIndex = 0;
    let shortestDistance = Number.POSITIVE_INFINITY;

    Array.from(grid.children).forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - gridLeft);
      if (distance < shortestDistance) {
        nextIndex = index;
        shortestDistance = distance;
      }
    });

    const lastIndex = testimonials.length - visibleCount;
    const clampedIndex = Math.min(nextIndex, lastIndex);
    setActiveIndex((current) => current === clampedIndex ? current : clampedIndex);
  }

  function showTestimonial(index: number) {
    const grid = gridRef.current;
    const card = grid?.children.item(index);
    if (!grid || !(card instanceof HTMLElement)) return;

    const left = grid.scrollLeft + card.getBoundingClientRect().left - grid.getBoundingClientRect().left;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    grid.scrollTo({ left, behavior });
    setActiveIndex(index);
  }

  return (
    <section className="trusted-researchers-section" aria-labelledby="trusted-researchers-title">
      <div className="trusted-researchers-content">
        <p className="trusted-researchers-eyebrow">Author Experiences</p>
        <div className="trusted-researchers-heading">
          <h2 id="trusted-researchers-title">Trusted by Researchers</h2>
          <p>Hear from authors about their experiences with the Reseapro publishing journey.</p>
        </div>
        <div className="trusted-researchers-grid" onScroll={updateActiveIndex} ref={gridRef}>
          {testimonials.map((testimonial, index) => (
            <Card
              as="article"
              className="ui-card-testimonialCard trusted-researchers-card"
              key={`${testimonial.authorImage}-${testimonial.rating}-${index}`}
              padding="none"
              radius="lg"
              variant="plain"
            >
              <Image
                className="ui-card-testimonialAvatar"
                src={testimonial.authorImage}
                width={88}
                height={85}
                alt=""
                unoptimized
              />
              <blockquote className="ui-card-testimonialQuote">
                Donec auctor ligula sit amet mauris tincidunt, et viverra libero congue. Morbi
                vehicula interdum felis, non euismod felis auctor non. Phasellus facilisis urna ut
                metus mollis, a sollicitudin libero suscipit.
              </blockquote>
              <div className="ui-card-testimonialDivider">
                <Image src={testimonial.dividerImage} width={349} height={1} alt="" />
              </div>
              <div className="ui-card-testimonialAuthorRow">
                <div className="ui-card-testimonialIdentity">
                  <p className="ui-card-testimonialName">Lorem Ipsum</p>
                  <p className="ui-card-testimonialHandle">@loremipsumtext</p>
                </div>
                {testimonial.ratingIcons ? (
                  <span className="ui-card-testimonialRating" role="img" aria-label={`Rated ${testimonial.rating} out of 5 stars`}>
                    {testimonial.ratingIcons.map((icon) => (
                      <Image key={icon} className="ui-card-testimonialRatingIcon" src={icon} width={16} height={14} alt="" />
                    ))}
                  </span>
                ) : (
                  <Image
                    src={testimonial.ratingImage ?? "/testimonials/rating-three.svg"}
                    width={82}
                    height={14}
                    alt={`Rated ${testimonial.rating} out of 5 stars`}
                  />
                )}
              </div>
            </Card>
          ))}
        </div>
        <nav className="trusted-researchers-pagination" aria-label="Testimonial pagination">
          {Array.from({ length: testimonials.length - visibleCount + 1 }, (_, index) => (
            <button
              aria-label={`Show testimonials starting at ${index + 1}`}
              aria-pressed={activeIndex === index}
              className="trusted-researchers-paginationButton"
              key={index}
              onClick={() => showTestimonial(index)}
              type="button"
            />
          ))}
        </nav>
      </div>
    </section>
  );
}
