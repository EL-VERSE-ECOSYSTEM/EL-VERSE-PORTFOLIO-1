import { platformCount, platformGroups, type PlatformEntry } from "@/data/platformStack";

const PlatformWordmark = ({ platform }: { platform: PlatformEntry }) => (
  <span className="platform-wordmark">
    {platform.icon && (
      <img
        src={`https://cdn.simpleicons.org/${platform.icon}`}
        alt=""
        loading="lazy"
        decoding="async"
        onError={(event) => { event.currentTarget.hidden = true; }}
      />
    )}
    {platform.name}
  </span>
);

const retainedPlatforms: PlatformEntry[] = [
  { name: "Google", description: "" },
  { name: "Microsoft", description: "" },
  { name: "NervaTech", description: "" },
  { name: "Cleva", description: "" },
];

const Platforms = () => {
  const platforms = platformGroups.flatMap((group) => group.platforms);
  const marqueePlatforms = [...platforms, ...retainedPlatforms];

  return (
    <section id="platforms" aria-labelledby="platforms-heading" className="platforms-section relative overflow-hidden py-16 md:py-24">
      <div className="container relative z-10 mx-auto px-4">
        <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold text-primary">{platformCount}-item technology and platform guide</p>
            <h2 id="platforms-heading" className="max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">Technology Stack & Platforms</h2>
          </div>
        </div>

        <div className="platform-marquee" role="region" tabIndex={0} aria-label="Technology Stack & Platforms">
          <div className="platform-track">
            {[false, true].map((duplicate) => (
              <ul key={String(duplicate)} className="platform-row" aria-label={duplicate ? undefined : "Platforms"} aria-hidden={duplicate || undefined}>
                {marqueePlatforms.map((platform, index) => (
                  <li key={`${platform.name}-${index}`}><PlatformWordmark platform={platform} /></li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          {platformGroups.map((group, index) => (
            <details key={group.title} className="platform-group" open={index === 0}>
              <summary>
                <span className="platform-group-title">{group.title}</span>
                <span className="platform-group-count">{group.platforms.length}</span>
                <span className="platform-group-description">{group.description}</span>
                <span className="platform-group-toggle" aria-hidden="true" />
              </summary>
              <ul className="platform-directory">
                {group.platforms.map((platform) => (
                  <li key={platform.name} className="platform-entry">
                    <div className="platform-entry-heading">
                      <PlatformWordmark platform={platform} />
                      {platform.status && <span className="platform-status">{platform.status}</span>}
                    </div>
                    <p>{platform.description}</p>
                    {platform.source && <a href={platform.source} target="_blank" rel="noreferrer">View cost analysis</a>}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          The guide includes technologies already in the stack and platforms for exploration. Google, Microsoft, NervaTech, and Cleva remain in the marquee from the earlier showcase. A listing does not imply a formal partnership, sponsorship, endorsement, or active integration.
        </p>
      </div>
    </section>
  );
};

export default Platforms;
