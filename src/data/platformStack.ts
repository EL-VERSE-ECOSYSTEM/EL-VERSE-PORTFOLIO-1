export interface PlatformEntry {
  name: string;
  description: string;
  status?: "In stack";
  icon?: string;
  source?: string;
}

export interface PlatformGroup {
  title: string;
  description: string;
  platforms: PlatformEntry[];
}

export const platformGroups: PlatformGroup[] = [
  {
    title: "Payments & Fintech",
    description: "Payments for EL SPACE and creator payouts",
    platforms: [
      { name: "Paystack", icon: "paystack", status: "In stack", description: "Naira rails and local payment collection; already part of the stack." },
      { name: "Flutterwave", icon: "flutterwave", description: "Multi-country African payments (cards, mobile money, transfers) for regional expansion." },
      { name: "Stripe", icon: "stripe", description: "Global subscriptions and payouts for international users and enterprise clients." },
      { name: "Moniepoint", description: "Business banking and payment infrastructure for agencies and SMEs." },
      { name: "DPO Group", description: "East/Southern Africa payment gateway if EL VERSE expands beyond West Africa." },
      { name: "Yuno", description: "Payment orchestration so global clients can activate African providers through one integration." },
    ],
  },
  {
    title: "Cloud, Backend & Real-time Infrastructure",
    description: "Infrastructure options for NEXEL and the wider ecosystem",
    platforms: [
      { name: "Vercel", icon: "vercel", status: "In stack", description: "Frontend deployment and serverless functions; already in use." },
      { name: "Supabase", icon: "supabase", status: "In stack", description: "Auth, database, storage, and real-time subscriptions; already part of the stack." },
      { name: "Render", icon: "render", description: "Full-stack cloud hosting for background jobs and services." },
      { name: "AWS", icon: "amazonaws", description: "Scalable compute, storage, and CDN for media-heavy social workloads." },
      { name: "Google Cloud", icon: "googlecloud", description: "Global infrastructure and data services; also the home of Gemini." },
      { name: "Microsoft Azure", icon: "microsoftazure", description: "Enterprise-grade cloud and identity services." },
      { name: "EdgeBase", description: "Open-source edge-native backend-as-a-service; a 1M-MAU social app scenario is estimated at roughly $149/mo on EdgeBase.", source: "https://edgebase.fun/docs/why-edgebase/cost-analysis/" },
      { name: "Appwrite", icon: "appwrite", description: "Open-source BaaS alternative with real-time WebSocket subscriptions; avoids vendor lock-in for NEXEL’s backend." },
      { name: "InstantDB", description: "Real-time reactive database designed for social and multiplayer apps, reducing traditional three-tier complexity." },
    ],
  },
  {
    title: "AI",
    description: "AI references for research and product exploration",
    platforms: [
      { name: "OpenAI (ChatGPT)", icon: "openai", description: "Code generation, moderation support, and product ideation for NEXEL’s AI features." },
      { name: "Google Gemini", icon: "googlegemini", description: "Multimodal AI for search, recommendations, and content understanding inside the app." },
    ],
  },
  {
    title: "Content Moderation & Trust/Safety",
    description: "Services to evaluate for moderation and safety workflows",
    platforms: [
      { name: "Moonbounce", description: "Real-time AI moderation platform that evaluates text and images against structured safety policies at scale." },
      { name: "Sightengine", description: "Moderation API for text and images." },
      { name: "ActiveFence (Alice)", description: "Trust-and-safety intelligence covering hate speech, child safety, and threat detection." },
      { name: "WebPurify", description: "Content-moderation API often paired with human review workflows." },
    ],
  },
  {
    title: "Live Streaming & Real-time Engagement",
    description: "Options for live rooms and real-time interaction",
    platforms: [
      { name: "Mux", icon: "mux", description: "Video infrastructure API focused on live streaming and VOD; supports sub-second latency for smaller rooms." },
      { name: "Agora", icon: "agora", description: "Real-time audio/video SDK optimized for low-latency live interactions, live rooms, and social engagement." },
      { name: "LiveKit", icon: "livekit", description: "Open-source live streaming and real-time communication stack for embedding streaming inside apps." },
    ],
  },
  {
    title: "Creator Monetization & Influencer Marketing",
    description: "Platforms to explore for creator commerce and brand campaigns",
    platforms: [
      { name: "Stan Store", description: "Link-in-bio storefront for creators to sell digital products, courses, and memberships." },
      { name: "Fanvue", description: "Creator monetization API with checkout links, payout webhooks, and sales tracking." },
      { name: "Trenderz", description: "AI-powered influencer/UGC platform tailored to African markets, connecting brands with local creators." },
      { name: "Wowzi", description: "Platform linking brands with nano- and micro-influencers." },
      { name: "Beza", description: "Nigerian creator-marketing platform with escrow-protected payments between brands and creators." },
    ],
  },
  {
    title: "Analytics, Listening & Social Management",
    description: "Tools to understand NEXEL’s audience and support its community channels",
    platforms: [
      { name: "Brand24", icon: "brand24", description: "Social listening tool that includes Threads monitoring; useful for tracking NEXEL mentions and competitor conversations." },
      { name: "YouScan", description: "AI-powered social listening and visual analytics for brands and startups." },
      { name: "Sprinklr", icon: "sprinklr", description: "Unified social media management, listening, and engagement platform." },
      { name: "Buffer", icon: "buffer", description: "Lightweight social scheduling and publishing for NEXEL’s marketing and creator-support content." },
    ],
  },
  {
    title: "Community, Talent & Operations",
    description: "Platforms and services across the EL VERSE ecosystem",
    platforms: [
      { name: "Discourse", icon: "discourse", description: "Open-source discussion forum for developer communities and NEXEL user feedback." },
      { name: "Bonfire", description: "Open-source, modular federated social networking platform for community-controlled spaces." },
      { name: "Andela", description: "Model for sourcing and placing African engineering talent." },
      { name: "Toptal", icon: "toptal", description: "Curated freelance network for high-end client projects through EL SPACE." },
      { name: "Jira", icon: "jira", description: "Sprint planning and issue tracking for ELCODERS and the NEXEL launch team." },
      { name: "Moodle", icon: "moodle", description: "LMS for structured course delivery in ELITES and EL ACCESS." },
      { name: "OneSignal", icon: "onesignal", description: "Push notification, email, and SMS service for likes, follows, direct messages, and re-engagement." },
    ],
  },
];

export const platformCount = platformGroups.reduce((count, group) => count + group.platforms.length, 0);
