import type {
  BusinessType,
  Section,
  SectionType,
  SiteTheme,
  Tone,
} from "@/lib/site/types";
import { uid } from "@/lib/site/factories";

interface SectionCopy {
  tagline: string;
  hero: { headline: string; subheadline: string; ctaLabel: string };
  featuresTitle: string;
  features: { icon: string; title: string; description: string }[];
  about: { title: string; body: string };
  gallery?: { title: string; labels: string[] };
  testimonials: {
    title: string;
    items: { quote: string; author: string; role: string }[];
  };
  contact: { title: string; body: string; buttonLabel: string };
}

export interface Preset {
  theme: SiteTheme;
  baseHue: number;
  hasGallery: boolean;
  defaultName: string;
  copy: Record<Tone, SectionCopy>;
}

const light = (primary: string): SiteTheme => ({
  primaryColor: primary,
  backgroundColor: "#ffffff",
  textColor: "#18181b",
  font: "sans",
  radius: "md",
  mode: "light",
});

export const PRESETS: Record<BusinessType, Preset> = {
  plumber: {
    theme: { ...light("#1d4ed8"), radius: "md" },
    baseHue: 220,
    hasGallery: false,
    defaultName: "BlueLine Plumbing",
    copy: {
      professional: {
        tagline: "Reliable plumbing, done right",
        hero: {
          headline: "Plumbing problems, solved the same day",
          subheadline:
            "{name} provides licensed, insured plumbing services for homes and businesses. Upfront pricing, no surprises.",
          ctaLabel: "Get a free quote",
        },
        featuresTitle: "What we do",
        features: [
          { icon: "wrench", title: "Repairs & maintenance", description: "Leaks, clogs, water heaters, and everything in between — fixed right the first time." },
          { icon: "clock", title: "24/7 emergency service", description: "Burst pipe at 2am? We answer the phone and we show up, day or night." },
          { icon: "shield", title: "Licensed & insured", description: "Fully certified technicians and a workmanship guarantee on every job." },
        ],
        about: {
          title: "Your neighborhood plumbers",
          body: "{name} has served the local community for over a decade. We believe in honest work, clear communication, and leaving every home cleaner than we found it. Our team is background-checked, trained on the latest equipment, and committed to getting it right.",
        },
        testimonials: {
          title: "What our customers say",
          items: [
            { quote: "They arrived within the hour and fixed our water heater the same day. Professional from start to finish.", author: "Maria G.", role: "Homeowner" },
            { quote: "Transparent pricing and quality work. The only plumbers we call now.", author: "David R.", role: "Property manager" },
          ],
        },
        contact: {
          title: "Need a plumber?",
          body: "Call us or request a quote online. We respond within 30 minutes during business hours.",
          buttonLabel: "Request a quote",
        },
      },
      friendly: {
        tagline: "We fix leaks, not your wallet",
        hero: {
          headline: "Got a leak? We're on it! 🔧",
          subheadline:
            "Hey, we're {name} — your friendly neighborhood plumbers. Fast fixes, fair prices, and we always clean up after ourselves.",
          ctaLabel: "Get help now",
        },
        featuresTitle: "How we can help",
        features: [
          { icon: "wrench", title: "We fix everything", description: "Drippy faucets, grumpy water heaters, mystery clogs — bring it on." },
          { icon: "clock", title: "Always on call", description: "Plumbing disasters don't wait for business hours, and neither do we." },
          { icon: "shield", title: "No-stress guarantee", description: "Licensed, insured, and if you're not happy, we'll make it right. Simple." },
        ],
        about: {
          title: "Hi, we're your plumbers!",
          body: "{name} started with one van and a simple idea: plumbing service that doesn't make you dread the bill. Ten years later we're still that team — just with more vans, more tools, and a lot more happy customers.",
        },
        testimonials: {
          title: "People like us! They really do",
          items: [
            { quote: "Super friendly crew, showed up fast, and even gave my dog a treat. 10/10.", author: "Maria G.", role: "Homeowner" },
            { quote: "Fixed the clog AND explained how to avoid it next time. Love these folks.", author: "David R.", role: "Property manager" },
          ],
        },
        contact: {
          title: "Let's fix that thing",
          body: "Drop us a line — we'll get back to you fast (usually faster than your drain empties).",
          buttonLabel: "Say hello",
        },
      },
    },
  },

  restaurant: {
    theme: { ...light("#b91c1c"), font: "serif", radius: "none" },
    baseHue: 20,
    hasGallery: true,
    defaultName: "Olive & Ember",
    copy: {
      professional: {
        tagline: "Seasonal cooking, warm hospitality",
        hero: {
          headline: "A table worth gathering around",
          subheadline:
            "{name} serves seasonal dishes made from locally sourced ingredients, in a room designed for lingering.",
          ctaLabel: "Reserve a table",
        },
        featuresTitle: "Why dine with us",
        features: [
          { icon: "utensils", title: "Seasonal menu", description: "Our menu changes with the harvest — what's best right now is what's on your plate." },
          { icon: "leaf", title: "Local ingredients", description: "We partner with farms within fifty miles for produce, dairy, and meat." },
          { icon: "sparkles", title: "Private dining", description: "An intimate room for celebrations, rehearsals, and gatherings up to twenty." },
        ],
        about: {
          title: "Our story",
          body: "{name} opened with a simple conviction: that a great meal is equal parts food, room, and company. Our chefs build each menu around the season, our staff remembers your name, and our door is open seven days a week.",
        },
        gallery: {
          title: "From the kitchen",
          labels: ["Wood-fired mains", "Fresh pasta", "Seasonal starters", "House desserts", "The dining room", "Behind the pass"],
        },
        testimonials: {
          title: "Kind words",
          items: [
            { quote: "Every dish felt considered. The kind of place you measure other restaurants against.", author: "Local Food Journal", role: "Review" },
            { quote: "We've celebrated three anniversaries here. It never misses.", author: "Sarah & Tom", role: "Regulars" },
          ],
        },
        contact: {
          title: "Visit us",
          body: "Open Tuesday through Sunday, 5pm to late. Walk-ins welcome at the bar.",
          buttonLabel: "Book a table",
        },
      },
      friendly: {
        tagline: "Good food, good mood",
        hero: {
          headline: "Come hungry. Leave happy. 🍝",
          subheadline:
            "We're {name} — a neighborhood spot where the pasta is fresh, the wine flows, and nobody rushes you out the door.",
          ctaLabel: "Grab a table",
        },
        featuresTitle: "The good stuff",
        features: [
          { icon: "utensils", title: "Made fresh daily", description: "Pasta rolled every morning, bread from our own oven, sauces that simmer all day." },
          { icon: "leaf", title: "Farm friends", description: "Our ingredients come from farmers we know by name (and hug, occasionally)." },
          { icon: "sparkles", title: "Party with us", description: "Birthdays, breakups, Tuesdays — our back room is yours for any occasion." },
        ],
        about: {
          title: "Hey, welcome in!",
          body: "{name} is what happens when a family that argues about recipes opens a restaurant. We cook the food we grew up loving, pour generous glasses, and treat every guest like they're staying for the weekend.",
        },
        gallery: {
          title: "Drool-worthy moments",
          labels: ["That pasta tho", "Fresh from the oven", "Starters to share", "Dessert o'clock", "Where you'll sit", "Kitchen chaos"],
        },
        testimonials: {
          title: "Don't take our word for it",
          items: [
            { quote: "I dream about the carbonara. Genuinely. While asleep.", author: "Jess M.", role: "Pasta enthusiast" },
            { quote: "Staff treats you like family. Loud, fun, delicious family.", author: "Carlos T.", role: "Friday regular" },
          ],
        },
        contact: {
          title: "Come say hi",
          body: "We're open Tuesday–Sunday, 5pm until the last story's been told.",
          buttonLabel: "Reserve now",
        },
      },
    },
  },

  photographer: {
    theme: { primaryColor: "#0f172a", backgroundColor: "#fafaf9", textColor: "#1c1917", font: "serif", radius: "none", mode: "light" },
    baseHue: 280,
    hasGallery: true,
    defaultName: "Lenscraft Studio",
    copy: {
      professional: {
        tagline: "Photography with intention",
        hero: {
          headline: "Moments, made permanent",
          subheadline:
            "{name} is a photography studio specializing in weddings, portraits, and editorial work. Quiet, candid, and considered.",
          ctaLabel: "View availability",
        },
        featuresTitle: "Services",
        features: [
          { icon: "heart", title: "Weddings", description: "Full-day coverage with a documentary approach — your day, as it actually felt." },
          { icon: "camera", title: "Portraits", description: "Individual and family sessions in studio or on location." },
          { icon: "image", title: "Editorial", description: "Commissioned work for brands and publications, on time and on brief." },
        ],
        about: {
          title: "Behind the lens",
          body: "{name} began with a film camera and a habit of noticing. A decade in, the approach hasn't changed: stay quiet, stay curious, and let real moments lead. Every gallery is edited by hand and delivered within three weeks.",
        },
        gallery: {
          title: "Selected work",
          labels: ["Golden hour", "The first look", "Studio sessions", "City frames", "Quiet details", "In motion"],
        },
        testimonials: {
          title: "From past clients",
          items: [
            { quote: "The photos felt like memories, not poses. We cried going through the gallery.", author: "Anna & James", role: "Wedding clients" },
            { quote: "Direction was effortless and the results were beyond the brief.", author: "Marlowe Co.", role: "Brand client" },
          ],
        },
        contact: {
          title: "Let's make something",
          body: "Booking now for the upcoming season. Tell us about your date or project.",
          buttonLabel: "Inquire",
        },
      },
      friendly: {
        tagline: "Real moments, zero stiff poses",
        hero: {
          headline: "Photos you'll actually love 📸",
          subheadline:
            "Hi! We're {name}. We take photos of real laughs, happy tears, and golden-hour magic — no awkward prom poses, promise.",
          ctaLabel: "Let's shoot",
        },
        featuresTitle: "What we shoot",
        features: [
          { icon: "heart", title: "Weddings", description: "We blend in, you party, and the photos look like the best day ever (because it was)." },
          { icon: "camera", title: "Portraits", description: "Solo, couples, families, pets — if it can smile (or boop), we'll shoot it." },
          { icon: "image", title: "Brand shoots", description: "Scroll-stopping images for your website, socials, and that billboard dream." },
        ],
        about: {
          title: "Oh hey, that's us!",
          body: "{name} is a small studio with a big camera bag and an even bigger soft spot for genuine moments. We'll chat, you'll relax, and somewhere in between we'll catch the shots you'll frame.",
        },
        gallery: {
          title: "Recent favorites",
          labels: ["Golden hour glow", "Happy tears", "Studio fun", "City wandering", "The little things", "Caught mid-laugh"],
        },
        testimonials: {
          title: "Happy humans",
          items: [
            { quote: "They made my camera-shy husband look like a movie star. Witchcraft, honestly.", author: "Anna & James", role: "Newlyweds" },
            { quote: "The most fun we've had at a brand shoot. And the photos? Unreal.", author: "Marlowe Co.", role: "Brand client" },
          ],
        },
        contact: {
          title: "Let's hang out",
          body: "Tell us about your day, your dog, or your big idea. We'll bring the camera.",
          buttonLabel: "Get in touch",
        },
      },
    },
  },

  fitness: {
    theme: { primaryColor: "#ea580c", backgroundColor: "#ffffff", textColor: "#1c1917", font: "sans", radius: "xl", mode: "light" },
    baseHue: 25,
    hasGallery: false,
    defaultName: "Forge Fitness",
    copy: {
      professional: {
        tagline: "Train with purpose",
        hero: {
          headline: "Stronger starts here",
          subheadline:
            "{name} combines expert coaching, structured programming, and a supportive community to help you reach measurable results.",
          ctaLabel: "Start your trial",
        },
        featuresTitle: "Programs",
        features: [
          { icon: "dumbbell", title: "Strength training", description: "Progressive barbell and functional programs for every level." },
          { icon: "users", title: "Group classes", description: "High-energy sessions capped at twelve, so coaches see every rep." },
          { icon: "zap", title: "Personal coaching", description: "One-on-one programming, nutrition guidance, and accountability." },
        ],
        about: {
          title: "More than a gym",
          body: "{name} was founded on the belief that consistency beats intensity. Our coaches build sustainable programs, track your progress, and adjust as you grow. No gimmicks — just structured training that works.",
        },
        testimonials: {
          title: "Member results",
          items: [
            { quote: "Down 30 pounds and deadlifting double my bodyweight. The coaching here is unmatched.", author: "Priya S.", role: "Member, 2 years" },
            { quote: "First gym where I actually stuck with it. The community keeps you coming back.", author: "Mike D.", role: "Member, 1 year" },
          ],
        },
        contact: {
          title: "Start today",
          body: "Book a free intro session and tour. No pressure, no contracts.",
          buttonLabel: "Book free intro",
        },
      },
      friendly: {
        tagline: "Sweat now, high-five later",
        hero: {
          headline: "Let's get you strong 💪",
          subheadline:
            "Welcome to {name} — where the music's loud, the coaches know your name, and every workout ends with a high five.",
          ctaLabel: "Try us free",
        },
        featuresTitle: "Pick your flavor",
        features: [
          { icon: "dumbbell", title: "Lift heavy things", description: "Barbells, kettlebells, and that satisfying clank of progress." },
          { icon: "users", title: "Squad sessions", description: "Small classes, big energy. Suffering is better with friends." },
          { icon: "zap", title: "Your own coach", description: "A plan built for you, plus someone who notices when you skip leg day." },
        ],
        about: {
          title: "The least scary gym ever",
          body: "{name} is for everyone who's ever felt weird walking into a gym. No mirrors-and-judgment vibes here — just good coaches, great people, and workouts that leave you grinning (and slightly unable to climb stairs).",
        },
        testimonials: {
          title: "Sweaty success stories",
          items: [
            { quote: "I came for the workouts, stayed for the people. Also I have abs now?!", author: "Priya S.", role: "Member & believer" },
            { quote: "The coaches celebrate your PRs louder than you do. Love this place.", author: "Mike D.", role: "Reformed couch potato" },
          ],
        },
        contact: {
          title: "First one's on us",
          body: "Come try a free class. Worst case, you get a great workout. Best case, you find your people.",
          buttonLabel: "Claim free class",
        },
      },
    },
  },

  salon: {
    theme: { primaryColor: "#a21caf", backgroundColor: "#fdf4ff", textColor: "#3b0764", font: "serif", radius: "xl", mode: "light" },
    baseHue: 310,
    hasGallery: true,
    defaultName: "Velvet & Vine",
    copy: {
      professional: {
        tagline: "Beauty, tailored to you",
        hero: {
          headline: "Look like yourself, on your best day",
          subheadline:
            "{name} offers expert hair, skin, and nail services in a calm, considered space. Every appointment begins with a consultation.",
          ctaLabel: "Book an appointment",
        },
        featuresTitle: "Services",
        features: [
          { icon: "scissors", title: "Hair", description: "Cuts, color, and styling by senior stylists trained in the latest techniques." },
          { icon: "sparkles", title: "Skin", description: "Facials and treatments customized to your skin's needs and goals." },
          { icon: "gem", title: "Nails", description: "Manicures and pedicures with premium, non-toxic products." },
        ],
        about: {
          title: "Our philosophy",
          body: "{name} believes great service starts with listening. Our team trains continuously, our products are chosen carefully, and our space is designed to let you exhale the moment you walk in.",
        },
        gallery: {
          title: "Recent work",
          labels: ["Balayage", "Precision cuts", "Bridal styling", "Glow facials", "Nail art", "The studio"],
        },
        testimonials: {
          title: "Client love",
          items: [
            { quote: "The first salon that actually listened to what I wanted. I've never left disappointed.", author: "Renee W.", role: "Client, 3 years" },
            { quote: "Impeccable attention to detail, every single visit.", author: "Tasha B.", role: "Bridal client" },
          ],
        },
        contact: {
          title: "Reserve your visit",
          body: "Book online or call us. New clients receive a complimentary consultation.",
          buttonLabel: "Book now",
        },
      },
      friendly: {
        tagline: "Come in. Glow out. ✨",
        hero: {
          headline: "Your hair called. It wants an upgrade ✨",
          subheadline:
            "Hi gorgeous! We're {name} — the salon where great hair days are manufactured daily and the playlists are immaculate.",
          ctaLabel: "Treat yourself",
        },
        featuresTitle: "Ways to glow",
        features: [
          { icon: "scissors", title: "Hair magic", description: "Cuts, color, blowouts — leave looking like the main character." },
          { icon: "sparkles", title: "Skin things", description: "Facials so relaxing you might fall asleep. (It happens. We're flattered.)" },
          { icon: "gem", title: "Nail art", description: "From classic to chaotic-cute, your nails are our canvas." },
        ],
        about: {
          title: "The vibe in here",
          body: "{name} is equal parts salon and group chat. Come for the balayage, stay for the conversation, leave feeling like a new person. We've been making good hair days happen since day one.",
        },
        gallery: {
          title: "Proof we're good at this",
          labels: ["Balayage dreams", "Fresh chops", "Bride mode", "Glow-ups", "Tiny masterpieces", "Our happy place"],
        },
        testimonials: {
          title: "The reviews are in",
          items: [
            { quote: "I walked in stressed and walked out a goddess. Standing appointment forever.", author: "Renee W.", role: "Loyal regular" },
            { quote: "They hyped me up so much I almost cried. Also, best hair of my life.", author: "Tasha B.", role: "Bride-to-be" },
          ],
        },
        contact: {
          title: "Let's get you booked",
          body: "Slots fill fast (we're popular like that). Grab yours online or give us a ring.",
          buttonLabel: "Book my glow-up",
        },
      },
    },
  },

  cafe: {
    theme: { primaryColor: "#92400e", backgroundColor: "#fffbeb", textColor: "#451a03", font: "sans", radius: "xl", mode: "light" },
    baseHue: 35,
    hasGallery: false,
    defaultName: "Driftwood Coffee",
    copy: {
      professional: {
        tagline: "Carefully sourced, expertly brewed",
        hero: {
          headline: "Coffee worth slowing down for",
          subheadline:
            "{name} roasts single-origin beans in small batches and serves them in a space built for conversation and quiet work alike.",
          ctaLabel: "See our menu",
        },
        featuresTitle: "What we pour",
        features: [
          { icon: "coffee", title: "Single-origin espresso", description: "Rotating selections roasted in-house weekly, dialed in daily." },
          { icon: "leaf", title: "Direct trade", description: "We buy directly from growers and pay above-market rates, every harvest." },
          { icon: "heart", title: "Fresh pastries", description: "Baked each morning by our kitchen — croissants, seasonal galettes, and more." },
        ],
        about: {
          title: "Our craft",
          body: "{name} started as a roasting experiment in a garage and became a neighborhood fixture. We approach coffee the way good kitchens approach food: source carefully, prepare precisely, serve warmly.",
        },
        testimonials: {
          title: "From our regulars",
          items: [
            { quote: "The best flat white in the city, full stop.", author: "Jordan K.", role: "Daily regular" },
            { quote: "My remote office, my weekend ritual, my favorite room in the neighborhood.", author: "Sam P.", role: "Member of the mug club" },
          ],
        },
        contact: {
          title: "Find us",
          body: "Open daily 7am–6pm. Beans and subscriptions available online.",
          buttonLabel: "Order beans",
        },
      },
      friendly: {
        tagline: "Powered by caffeine and good vibes",
        hero: {
          headline: "But first, coffee ☕",
          subheadline:
            "Hey neighbor! {name} is your corner spot for seriously good coffee, warm pastries, and baristas who remember your order.",
          ctaLabel: "Peek the menu",
        },
        featuresTitle: "Reasons to visit",
        features: [
          { icon: "coffee", title: "The good stuff", description: "Small-batch roasts, perfect pours, and latte art we're a little too proud of." },
          { icon: "leaf", title: "Farm friends", description: "We know the folks who grow our beans. They're lovely. The beans are too." },
          { icon: "heart", title: "Warm carbs", description: "Croissants out of the oven at 7am sharp. Set your alarm. Worth it." },
        ],
        about: {
          title: "Hello from the bar!",
          body: "{name} began with a tiny roaster, a folding table, and a dream of being your favorite ten minutes of the day. Now we've got actual chairs! Come hang out — first-timers get a cookie on us.",
        },
        testimonials: {
          title: "Mug shots & kind words",
          items: [
            { quote: "They remembered my order on visit two. I've never felt so seen.", author: "Jordan K.", role: "Flat white loyalist" },
            { quote: "Half my novel was written at the window seat. Thanks for the refills.", author: "Sam P.", role: "Resident writer" },
          ],
        },
        contact: {
          title: "Come caffeinate",
          body: "Open every day, 7 to 6. The window seat is first come, first served — godspeed.",
          buttonLabel: "Get directions",
        },
      },
    },
  },

  lawyer: {
    theme: { primaryColor: "#1e3a5f", backgroundColor: "#ffffff", textColor: "#0f172a", font: "serif", radius: "none", mode: "light" },
    baseHue: 215,
    hasGallery: false,
    defaultName: "Hartwell & Associates",
    copy: {
      professional: {
        tagline: "Counsel you can rely on",
        hero: {
          headline: "Clear answers to complex legal questions",
          subheadline:
            "{name} provides experienced representation in business, estate, and family law. Direct access to your attorney, always.",
          ctaLabel: "Schedule a consultation",
        },
        featuresTitle: "Practice areas",
        features: [
          { icon: "briefcase", title: "Business law", description: "Formation, contracts, disputes, and ongoing counsel for growing companies." },
          { icon: "shield", title: "Estate planning", description: "Wills, trusts, and succession plans that protect what you've built." },
          { icon: "scale", title: "Family law", description: "Steady guidance through life's most difficult transitions." },
        ],
        about: {
          title: "About the firm",
          body: "{name} was founded on a straightforward principle: clients deserve plain-language advice and a lawyer who returns their calls. Our attorneys bring decades of combined experience and a record of measured, effective advocacy.",
        },
        testimonials: {
          title: "Client testimonials",
          items: [
            { quote: "They explained every step and delivered exactly what they promised.", author: "R. Donovan", role: "Business client" },
            { quote: "Compassionate, prepared, and relentless when it mattered.", author: "L. Okafor", role: "Family law client" },
          ],
        },
        contact: {
          title: "Discuss your matter",
          body: "Initial consultations are confidential and without obligation.",
          buttonLabel: "Request consultation",
        },
      },
      friendly: {
        tagline: "Law, minus the intimidation",
        hero: {
          headline: "Legal help that speaks human",
          subheadline:
            "We're {name} — lawyers who skip the jargon, explain your options clearly, and actually pick up the phone.",
          ctaLabel: "Let's talk",
        },
        featuresTitle: "How we help",
        features: [
          { icon: "briefcase", title: "Business stuff", description: "Contracts, formations, disputes — handled so you can get back to building." },
          { icon: "shield", title: "Planning ahead", description: "Wills and trusts without the doom and gloom. Future-you says thanks." },
          { icon: "scale", title: "Family matters", description: "Steady, kind guidance when life gets complicated." },
        ],
        about: {
          title: "Not your stereotypical law firm",
          body: "{name} believes legal advice should feel like talking to a smart friend, not deciphering ancient scrolls. We're rigorous where it counts and refreshingly normal everywhere else.",
        },
        testimonials: {
          title: "Nice things clients say",
          items: [
            { quote: "First lawyer who didn't make me feel dumb for asking questions.", author: "R. Donovan", role: "Small business owner" },
            { quote: "They turned a scary process into a manageable one. Forever grateful.", author: "L. Okafor", role: "Client" },
          ],
        },
        contact: {
          title: "Got a legal question?",
          body: "First chat is free and confidential. Bring your questions, skip the Latin.",
          buttonLabel: "Book a chat",
        },
      },
    },
  },

  startup: {
    theme: { primaryColor: "#7c3aed", backgroundColor: "#ffffff", textColor: "#18181b", font: "sans", radius: "xl", mode: "light" },
    baseHue: 265,
    hasGallery: false,
    defaultName: "Northbeam",
    copy: {
      professional: {
        tagline: "Build faster, ship smarter",
        hero: {
          headline: "The platform your team actually wants to use",
          subheadline:
            "{name} streamlines your workflow with intelligent automation, real-time collaboration, and integrations that just work.",
          ctaLabel: "Start free trial",
        },
        featuresTitle: "Why teams choose us",
        features: [
          { icon: "zap", title: "Instant setup", description: "Connect your stack and see value in minutes, not weeks of onboarding." },
          { icon: "users", title: "Built for teams", description: "Real-time collaboration with granular permissions and a full audit trail." },
          { icon: "lock", title: "Enterprise-grade security", description: "SOC 2 compliant, end-to-end encrypted, and SSO-ready out of the box." },
        ],
        about: {
          title: "Our mission",
          body: "{name} exists because modern teams deserve modern tools. We obsess over performance, sweat the details, and ship improvements weekly. Thousands of teams run on {name} — from two-person startups to the Fortune 500.",
        },
        testimonials: {
          title: "Loved by teams everywhere",
          items: [
            { quote: "Cut our reporting time by 80%. The ROI conversation took five minutes.", author: "Dana L.", role: "VP Operations, Acme Co" },
            { quote: "The rare tool that engineering and sales agree on.", author: "Chris V.", role: "CTO, Layerstack" },
          ],
        },
        contact: {
          title: "Ready to get started?",
          body: "Try {name} free for 14 days. No credit card required.",
          buttonLabel: "Get started",
        },
      },
      friendly: {
        tagline: "Work less, ship more 🚀",
        hero: {
          headline: "Your workflow, but make it effortless 🚀",
          subheadline:
            "Meet {name} — the tool that handles the boring parts so your team can do the fun parts. Set up in minutes, seriously.",
          ctaLabel: "Try it free",
        },
        featuresTitle: "The highlights reel",
        features: [
          { icon: "zap", title: "Stupid-fast setup", description: "Click, connect, done. You'll wonder what to do with the afternoon back." },
          { icon: "users", title: "Team-friendly", description: "Everyone in sync, nobody asking 'wait, which version is this?'" },
          { icon: "lock", title: "Fort Knox mode", description: "Bank-level security without the bank-level paperwork." },
        ],
        about: {
          title: "Why we built this",
          body: "{name} started because we were tired of tools that needed tools to manage them. So we built the thing we wished existed: fast, friendly, and genuinely fun to use. Turns out a few thousand teams wished for it too.",
        },
        testimonials: {
          title: "The fan mail",
          items: [
            { quote: "Our team actually cheered during the demo. Cheered!", author: "Dana L.", role: "VP Ops & new superfan" },
            { quote: "I've stopped dreading Mondays. That's worth every penny.", author: "Chris V.", role: "CTO, Layerstack" },
          ],
        },
        contact: {
          title: "Come build with us",
          body: "Two weeks free, no credit card, no sales calls unless you want one. Deal?",
          buttonLabel: "Let's go",
        },
      },
    },
  },

  generic: {
    theme: { primaryColor: "#0f766e", backgroundColor: "#ffffff", textColor: "#134e4a", font: "sans", radius: "md", mode: "light" },
    baseHue: 175,
    hasGallery: false,
    defaultName: "Brightside Co.",
    copy: {
      professional: {
        tagline: "Quality service, every time",
        hero: {
          headline: "Welcome to {name}",
          subheadline:
            "We deliver dependable service with attention to detail and a commitment to doing things right.",
          ctaLabel: "Get in touch",
        },
        featuresTitle: "What sets us apart",
        features: [
          { icon: "star", title: "Quality first", description: "We hold every project to a high standard, start to finish." },
          { icon: "clock", title: "On time, every time", description: "Clear timelines, honest updates, and deadlines we actually meet." },
          { icon: "heart", title: "Customer focused", description: "Your goals shape our work. We listen first, then deliver." },
        ],
        about: {
          title: "About us",
          body: "{name} was built on relationships and word of mouth. We believe good work speaks for itself, and we've grown by treating every client like our first.",
        },
        testimonials: {
          title: "What clients say",
          items: [
            { quote: "Professional, responsive, and a pleasure to work with.", author: "Alex F.", role: "Client" },
            { quote: "Exceeded expectations on every front. Highly recommended.", author: "Morgan H.", role: "Client" },
          ],
        },
        contact: {
          title: "Work with us",
          body: "Tell us about your project and we'll get back to you within one business day.",
          buttonLabel: "Contact us",
        },
      },
      friendly: {
        tagline: "Good people, great work",
        hero: {
          headline: "Hey there! We're {name} 👋",
          subheadline:
            "We do great work for great people, and we'd love for you to be one of them.",
          ctaLabel: "Say hello",
        },
        featuresTitle: "Why folks pick us",
        features: [
          { icon: "star", title: "We sweat the details", description: "The little things matter, and we treat them like big things." },
          { icon: "clock", title: "No waiting around", description: "Quick replies, clear timelines, zero radio silence." },
          { icon: "heart", title: "Actually nice to work with", description: "Our clients become friends. It's kind of our thing." },
        ],
        about: {
          title: "The short version",
          body: "{name} is a small team that cares a lot. We started this because we love the work, and we've stuck around because our clients keep telling their friends about us.",
        },
        testimonials: {
          title: "Kind words from kind people",
          items: [
            { quote: "Felt like working with friends who happen to be really good at their job.", author: "Alex F.", role: "Happy client" },
            { quote: "Ten out of ten, would recommend to literally everyone.", author: "Morgan H.", role: "Repeat client" },
          ],
        },
        contact: {
          title: "Let's chat",
          body: "Drop us a note — coffee's on us if you're local.",
          buttonLabel: "Reach out",
        },
      },
    },
  },
};

function emailFor(name: string): string {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "");
  return `hello@${slug || "yourbusiness"}.com`;
}

/** Per-section-type props for a given tone — used both to build sites and to re-key tone in place. */
export function tonedProps(
  preset: Preset,
  tone: Tone,
  name: string
): Partial<Record<SectionType, Record<string, unknown>>> {
  const copy = preset.copy[tone];
  const fill = (s: string) => s.replaceAll("{name}", name);
  const year = new Date().getFullYear();

  return {
    hero: {
      headline: fill(copy.hero.headline),
      subheadline: fill(copy.hero.subheadline),
      ctaLabel: copy.hero.ctaLabel,
      align: "center" as const,
    },
    features: {
      title: fill(copy.featuresTitle),
      items: copy.features.map((f) => ({ ...f, id: uid(), description: fill(f.description) })),
    },
    about: {
      title: fill(copy.about.title),
      body: fill(copy.about.body),
      imageHue: preset.baseHue,
    },
    ...(copy.gallery
      ? {
          gallery: {
            title: fill(copy.gallery.title),
            items: copy.gallery.labels.map((label, i) => ({
              id: uid(),
              label,
              hue: (preset.baseHue + i * 18) % 360,
            })),
          },
        }
      : {}),
    testimonials: {
      title: fill(copy.testimonials.title),
      items: copy.testimonials.items.map((t) => ({ ...t, id: uid(), quote: fill(t.quote) })),
    },
    contact: {
      title: fill(copy.contact.title),
      body: fill(copy.contact.body),
      email: emailFor(name),
      phone: "(555) 014-2890",
      buttonLabel: copy.contact.buttonLabel,
    },
    footer: {
      text: `© ${year} ${name}. All rights reserved.`,
      links: ["Home", "About", "Contact"],
    },
  };
}

export function buildSections(
  preset: Preset,
  tone: Tone,
  name: string
): Section[] {
  const props = tonedProps(preset, tone, name);
  const order: SectionType[] = [
    "hero",
    "features",
    "about",
    ...(preset.hasGallery ? (["gallery"] as SectionType[]) : []),
    "testimonials",
    "contact",
    "footer",
  ];
  return order.map(
    (type) => ({ id: uid(), type, props: props[type] }) as Section
  );
}
