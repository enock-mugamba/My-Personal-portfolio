
import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Problem Solving",
    description:
      "I enjoy breaking down complex problems and turning them into simple, practical solutions.",
  },
  {
    icon: Rocket,
    title: "Building",
    description:
      "I learn best by building real projects and turning ideas into working software.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "I enjoy working with others, sharing ideas, and learning from different perspectives.",
  },
  {
    icon: Lightbulb,
    title: "Always Learning",
    description:
      "Technology changes quickly, so I'm constantly exploring new tools and improving my skills.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Turning ideas into
              <span className="font-serif italic font-normal text-white">
                {" "}
                useful software.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a Software Engineering student who enjoys building things
                with technology and understanding how they work behind the
                scenes. I'm especially interested in web development and
                creating software that solves real problems.
              </p>

              <p>
                My experience comes mainly from working on personal and
                academic projects, where I've been developing my skills with
                technologies such as JavaScript, TypeScript, React, Node.js,
                and modern web development tools.
              </p>

              <p>
                I'm still growing as a developer, but I believe the best way
                to improve is by building, experimenting, making mistakes, and
                learning from them. My goal is to become a developer capable
                of creating reliable software that people can actually use.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "I don't just want to write code. I want to understand the
                problem, build a useful solution, and keep getting better at
                the process."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

