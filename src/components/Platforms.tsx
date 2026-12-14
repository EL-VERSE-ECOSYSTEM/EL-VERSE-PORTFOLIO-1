import { platforms, type PlatformEntry } from "@/data/platformStack";

const PlatformWordmark = ({ platform }: { platform: PlatformEntry }) => (
  <span className="platform-wordmark">
    {platform.icon && (
      <img
        src={`https://cdn.simpleicons.org/${platform.icon}`}
        alt=""
        loading="lazy"
        decoding="async"
        onError={(event) => event.currentTarget.remove()}
      />
    )}
    <span>{platform.name}</span>
  </span>
);

const Platforms = () => (
  <section id="platforms" aria-labelledby="platforms-heading" className="platforms-section surface-light relative overflow-hidden py-14 md:py-20">
    <div className="container relative z-10 mx-auto px-4">
      <h2 id="platforms-heading" className="mb-8 text-center text-2xl font-bold tracking-tight md:mb-10 md:text-4xl">
        Technology Stack & Platforms
      </h2>

      <div className="platform-marquee" role="region" tabIndex={0} aria-label="Technology Stack & Platforms">
        <div className="platform-track">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className="platform-row" aria-label={duplicate ? undefined : "Technology and platform logos"} aria-hidden={duplicate || undefined}>
              {platforms.map((platform) => (
                <li key={platform.name}><PlatformWordmark platform={platform} /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Platforms;
