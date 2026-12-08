import { googleReviews, googleReviewsSummary } from "@/content/data";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

function GoogleLogoIcon() {
  return (
    <svg
      className="w-5 h-5 shrink-0"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="inline-flex items-center gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, idx) => (
        <svg
          key={idx}
          className="w-4 h-4"
          viewBox="0 0 20 20"
          fill={idx < rating ? "#F59E0B" : "#CBD5E1"}
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function GoogleReviewsSection() {
  return (
    <section
      id="google-reviews"
      aria-labelledby="google-reviews-heading"
      className="section-padding"
      style={{ background: "var(--color-background)" }}
    >
      <div className="container-main">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <GoogleLogoIcon />
                <span className="text-eyebrow">Google Reviews</span>
              </div>
              <h2 className="text-h2" id="google-reviews-heading">
                What clients say on Google
              </h2>
              <p
                className="text-body-lg mt-3 max-w-2xl"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Verified client feedback from our official Google Business
                Profile.
              </p>
            </div>

            {/* Summary Rating Badge + Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]">
                <span
                  className="font-heading text-2xl font-bold leading-none"
                  style={{ color: "var(--color-text)" }}
                >
                  {googleReviewsSummary.rating.toFixed(1)}
                </span>
                <div>
                  <StarRating rating={Math.round(googleReviewsSummary.rating)} />
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    Based on {googleReviewsSummary.totalReviews} Google reviews
                  </p>
                </div>
              </div>

              <a
                href={googleReviewsSummary.reviewsModalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                aria-label="Read Navaroha reviews on Google (opens in a new tab)"
              >
                <span>Read on Google</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {googleReviews.map((review, index) => (
            <RevealOnScroll key={review.id} delay={index * 100}>
              <article className="card h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center font-heading font-bold text-sm border border-[var(--color-border)]"
                        style={{
                          background: "var(--gradient-brand-subtle)",
                          color: "var(--color-primary)",
                        }}
                      >
                        {review.initials}
                      </div>
                      <div>
                        <h3
                          className="font-heading font-semibold text-base capitalize"
                          style={{ color: "var(--color-text)" }}
                        >
                          {review.author}
                        </h3>
                        {review.authorBadge && (
                          <p
                            className="text-xs mt-0.5"
                            style={{ color: "var(--color-text-secondary)" }}
                          >
                            {review.authorBadge}
                          </p>
                        )}
                      </div>
                    </div>

                    <GoogleLogoIcon />
                  </div>

                  <div className="flex items-center gap-2.5 mb-4">
                    <StarRating rating={review.rating} />
                    <span
                      className="text-xs font-medium"
                      style={{ color: "var(--color-muted)" }}
                    >
                      {review.relativeTime}
                    </span>
                  </div>

                  <blockquote
                    className="text-sm sm:text-base leading-relaxed"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-4 mt-6 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
                  <span
                    className="text-xs font-medium"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Posted on Google
                  </span>
                  <a
                    href={googleReviewsSummary.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold hover:underline"
                    style={{ color: "var(--color-primary)" }}
                  >
                    View Google Profile ↗
                  </a>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
