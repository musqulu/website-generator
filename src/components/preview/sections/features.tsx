import type { FeaturesSection } from "@/lib/site/types";
import {
  Briefcase,
  Camera,
  Clock,
  Coffee,
  Dumbbell,
  Gem,
  Heart,
  Image as ImageIcon,
  Leaf,
  Lock,
  Scale,
  Scissors,
  Shield,
  Sparkles,
  Star,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  camera: Camera,
  clock: Clock,
  coffee: Coffee,
  dumbbell: Dumbbell,
  gem: Gem,
  heart: Heart,
  image: ImageIcon,
  leaf: Leaf,
  lock: Lock,
  scale: Scale,
  scissors: Scissors,
  shield: Shield,
  sparkles: Sparkles,
  star: Star,
  users: Users,
  wrench: Wrench,
  zap: Zap,
};

export function Features({ section }: { section: FeaturesSection }) {
  const { title, items } = section.props;

  return (
    <section
      data-element-id={section.id}
      data-element-label="Features section"
      className="px-10 py-20"
    >
      <h2
        data-element-id={`${section.id}:title`}
        data-element-label="Features title"
        className="text-center text-3xl font-semibold tracking-tight"
      >
        {title}
      </h2>
      <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-3">
        {items.map((item) => {
          const Icon = ICONS[item.icon] ?? Star;
          return (
            <div key={item.id} className="text-center">
              <div
                className="mx-auto flex size-12 items-center justify-center"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--site-primary) 12%, transparent)",
                  color: "var(--site-primary)",
                  borderRadius: "var(--site-radius)",
                }}
              >
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-70">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
