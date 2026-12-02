import Image from "next/image";
import { Card } from "@/components/ui/Card";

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
];

export default function TrustedByResearchers() {
  return (
    <section className="trusted-researchers-section" aria-labelledby="trusted-researchers-title">
      <div className="trusted-researchers-content">
        <p className="trusted-researchers-eyebrow">Author Experiences</p>
        <div className="trusted-researchers-heading">
          <h2 id="trusted-researchers-title">Trusted by Researchers</h2>
          <p>Hear from authors about their experiences with the Reseapro publishing journey.</p>
        </div>

        <div className="trusted-researchers-grid">
          {testimonials.map((testimonial) => (
            <Card
              as="article"
              key={`${testimonial.authorImage}-${testimonial.rating}`}
              className="ui-card-testimonialCard trusted-researchers-card"
            >
              {testimonial.authorImage && (
                <Image
                  className="ui-card-testimonialAvatar"
                  src={testimonial.authorImage}
                  width={88}
                  height={85}
                  alt=""
                  unoptimized
                />
              )}
              <blockquote className="ui-card-testimonialQuote">
                Donec auctor ligula sit amet mauris tincidunt, et viverra libero congue. Morbi vehicula interdum felis, non euismod felis auctor non. Phasellus facilisis urna ut metus mollis, a sollicitudin libero suscipit.
              </blockquote>
              <div className="ui-card-testimonialDivider">
                {testimonial.dividerImage && <Image src={testimonial.dividerImage} width={349} height={1} alt="" />}
              </div>
              <div className="ui-card-testimonialAuthorRow">
                <div className="ui-card-testimonialIdentity">
                  <p className="ui-card-testimonialName">Lorem Ipsum</p>
                  <p className="ui-card-testimonialHandle">@loremipsumtext</p>
                </div>
                {testimonial.ratingIcons?.length ? (
                  <span className="ui-card-testimonialRating" role="img" aria-label={`Rated ${testimonial.rating} out of 5 stars`}>
                    {testimonial.ratingIcons.map((icon) => (
                      <Image key={icon} className="ui-card-testimonialRatingIcon" src={icon} width={16} height={14} alt="" />
                    ))}
                  </span>
                ) : (
                  <Image
                    src={testimonial.ratingImage || "/cards/testimonial-rating.svg"}
                    width={testimonial.rating === 5 ? 78 : 82}
                    height={testimonial.rating === 5 ? 13 : 14}
                    alt={`Rated ${testimonial.rating} out of 5 stars`}
                  />
                )}
              </div>
            </Card>
          ))}
        </div>

        <Image
          className="trusted-researchers-pagination"
          src="/testimonials/pagination-dots.svg"
          width={92}
          height={16}
          alt=""
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
