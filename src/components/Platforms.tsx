const platforms = ["Paystack", "Google", "Microsoft", "Stripe", "NervaTech", "Cleva", "Vercel", "Supabase", "Render"];
const icons: Record<string, string> = {
  Paystack: "paystack", Google: "google", Microsoft: "microsoft", Stripe: "stripe",
  Vercel: "vercel", Supabase: "supabase", Render: "render",
};

const PlatformWordmark = ({ name }: { name: string }) => (
  <span className={`platform-wordmark platform-${name.toLowerCase().replace(/[^a-z]/g, "")}`}>
    {icons[name] && <img src={`https://cdn.simpleicons.org/${icons[name]}`} alt="" loading="lazy" decoding="async" />}
    {name}
  </span>
);

const Platforms = () => (
  <section aria-labelledby="platforms-heading" className="platforms-section relative overflow-hidden py-16 md:py-20">
    <div className="container relative z-10 mx-auto px-4">
      <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 id="platforms-heading" className="max-w-xl text-3xl font-bold tracking-tight md:text-4xl">Technologies and Platforms We Work With</h2>
      </div>
      <div className="platform-marquee" role="region" tabIndex={0} aria-label="Technologies and Platforms We Work With">
        <div className="platform-track">
          <ul className="platform-row" aria-label="Platforms">
            {platforms.map((name) => <li key={name}><PlatformWordmark name={name} /></li>)}
          </ul>
          <ul className="platform-row" aria-hidden="true">
            {platforms.map((name) => <li key={name}><PlatformWordmark name={name} /></li>)}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Platforms;
