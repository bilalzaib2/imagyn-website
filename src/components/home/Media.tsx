import { Container } from "@/components/Container";
import { WIDGET_ARTWORK } from "@/components/artwork";
import { getTheme } from "@/widget-demo/appearance";
import { getStorefront } from "@/widget-demo/storefronts";
import { ReviewCard, ReviewList, WidgetStage } from "@/widget-demo/widgets";
import { ArrowLink, DemoNote, ProLabel, SectionIntro } from "./parts";

// Photo and video reviews. Collecting both is free; what Pro adds is the dedicated Video
// Reviews Carousel surface (permissions.ts: canUseVideoReviews is true on every plan,
// canUseVideoReviewsCarousel is Pro). The copy says exactly that and no more.

const STORE = getStorefront("beauty");
const VideoArtwork = WIDGET_ARTWORK.video_reviews_carousel;

const POINTS = [
  { title: "Collected on every plan", body: "Customers attach photos or a video on the same form they write the review on. Nothing extra to set up, nothing to pay for." },
  { title: "Shown inside the review", body: "Media sits under the words it belongs to, and opens in a lightbox. A product-level gallery gathers every customer photo above the list." },
  { title: "A carousel for video", body: "On Pro, the Video Reviews Carousel gives customer video its own swipeable row: vertical first, tap to play, never autoplaying.", pro: true },
];

export function Media({ index = "04" }: { index?: string }) {
  return (
    <section className="border-t border-border py-[var(--section-y)]" aria-labelledby="media-title">
      <Container>
        <SectionIntro index={index} label="Photo and video reviews" id="media-title" title="Let customers show it, not just say it.">
          A photo of the mug on someone&rsquo;s desk does more than a paragraph about the glaze. Imagyn
          collects customer media with the review and puts it where the next shopper is looking.
        </SectionIntro>

        <div className="mt-14 grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:items-center">
          <div className="md-stage">
            <div className="md-video">{VideoArtwork ? <VideoArtwork /> : null}</div>
            <div className="md-review">
              <WidgetStage tokens={{ ...getTheme("rose").tokens, spacing: { density: "compact" } }} inheritColor={STORE.page.text}>
                <ReviewList>
                  <ReviewCard review={STORE.reviews[0]} palette={STORE.palette} showHelpful={false} />
                </ReviewList>
              </WidgetStage>
            </div>
          </div>

          <div>
            <ol className="flex flex-col">
              {POINTS.map((point, index) => (
                <li key={point.title} className={`grid grid-cols-[2.25rem_minmax(0,1fr)] py-6 ${index > 0 ? "border-t border-border" : "pt-0"}`}>
                  <span className="pt-1 font-mono text-[12px] tabular text-muted-foreground" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2.5 text-[18px] font-medium tracking-[-0.015em] text-foreground">
                      {point.title}
                      {point.pro ? <ProLabel /> : null}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-muted-foreground text-pretty">{point.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ArrowLink href="/features/photo-video-reviews" className="mt-2 pl-9">
              Photo and video reviews
            </ArrowLink>
          </div>
        </div>
        <div className="mt-5">
          <DemoNote>Sample review. Customer photos are illustrated, never stock imagery.</DemoNote>
        </div>
      </Container>
    </section>
  );
}
