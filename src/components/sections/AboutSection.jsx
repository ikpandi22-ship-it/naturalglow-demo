import brand from '../../config/brand';
import media from '../../data/media.json';
import MotionSection from '../common/MotionSection';
import SafeImage from '../common/SafeImage';
import SectionHeading from '../common/SectionHeading';

/**
 * Editorial two-column brand story with overlapping botanical imagery and 3 core values.
 */
export default function AboutSection() {
  const { eyebrow, title, paragraphs, values } = brand.sections.about;

  return (
    <MotionSection
      id="about"
      ariaLabelledBy="about-heading"
      className="section-padding bg-warm-white/65"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Overlapping Imagery */}
        <div className="relative mx-auto w-full max-w-md pb-12 sm:pb-16 lg:col-span-6 lg:max-w-none">
          <div className="aspect-[4/4.5] w-[86%] overflow-hidden rounded-card-lg border border-hairline bg-soft-sage/45 shadow-soft">
            <SafeImage
              src={media.about.primaryImage}
              alt={media.about.primaryAlt}
              width={720}
              height={810}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute bottom-0 right-0 w-[54%] overflow-hidden rounded-card border-4 border-warm-white bg-soft-sage/60 shadow-floating">
            <div className="aspect-[4/3.6] w-full">
              <SafeImage
                src={media.about.secondaryImage}
                alt={media.about.secondaryAlt}
                width={440}
                height={396}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Editorial Copy */}
        <div className="lg:col-span-6">
          <SectionHeading
            id="about-heading"
            eyebrow={eyebrow}
            title={title}
            align="left"
          />

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-ink sm:text-base">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-3">
            {values.map((val) => (
              <div key={val.label}>
                <h3 className="font-serif text-xl font-medium text-deep-forest">
                  {val.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-ink">{val.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
