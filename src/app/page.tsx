import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart3,
  Building2,
  Cuboid,
  ScrollText,
  Sparkles,
  TrendingUp,
  Waves,
} from "lucide-react";
import Link from "next/link";

const navigationCards = [
  {
    title: "Statistics",
    description:
      "Explore comprehensive data analytics and statistical insights with interactive charts and real-time metrics",
    href: "/stats",
    icon: BarChart3,
    gradient: "from-blue-500 via-blue-600 to-cyan-500",
    hoverGradient: "hover:from-blue-600 hover:via-blue-700 hover:to-cyan-600",
    shadowColor: "shadow-blue-500/25",
    hoverShadowColor: "group-hover:shadow-blue-500/40",
  },
  {
    title: "Graphs",
    description:
      "Visualize complex data relationships through dynamic and interactive graph representations",
    href: "/graphs",
    icon: TrendingUp,
    gradient: "from-emerald-500 via-emerald-600 to-teal-500",
    hoverGradient:
      "hover:from-emerald-600 hover:via-emerald-700 hover:to-teal-600",
    shadowColor: "shadow-emerald-500/25",
    hoverShadowColor: "group-hover:shadow-emerald-500/40",
  },
  {
    title: "3D Model",
    description:
      "Experience interactive 3D models with realistic lighting, smooth controls, and stunning visual effects",
    href: "/model",
    icon: Cuboid,
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    hoverGradient:
      "hover:from-violet-600 hover:via-purple-600 hover:to-fuchsia-600",
    shadowColor: "shadow-violet-500/25",
    hoverShadowColor: "group-hover:shadow-violet-500/40",
  },
  {
    title: "Our Clients",
    description:
      "Discover our prestigious client portfolio featuring industry-leading companies and success stories",
    href: "/clients",
    icon: Building2,
    gradient: "from-indigo-500 via-blue-500 to-purple-500",
    hoverGradient:
      "hover:from-indigo-600 hover:via-blue-600 hover:to-purple-600",
    shadowColor: "shadow-indigo-500/25",
    hoverShadowColor: "group-hover:shadow-indigo-500/40",
  },
  {
    title: "Ripple Effect",
    description:
      "Experience mesmerizing liquid ether animation with interactive ripple effects",
    href: "/ripple-effect",
    icon: Waves,
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    hoverGradient: "hover:from-purple-600 hover:via-pink-600 hover:to-rose-600",
    shadowColor: "shadow-purple-500/25",
    hoverShadowColor: "group-hover:shadow-purple-500/40",
  },
  {
    title: "Scroll Progress",
    description:
      "Track reading progress with elegant scroll indicators and smooth progress animations",
    href: "/scroll-progress",
    icon: ScrollText,
    gradient: "from-orange-500 via-red-500 to-pink-500",
    hoverGradient: "hover:from-orange-600 hover:via-red-600 hover:to-pink-600",
    shadowColor: "shadow-orange-500/25",
    hoverShadowColor: "group-hover:shadow-orange-500/40",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-100/20 via-transparent to-blue-100/20 dark:from-purple-900/10 dark:to-blue-900/10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10">
        {/* Enhanced Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-blue-600/5 to-emerald-600/5 animate-gradient-x" />
          <div className="relative container mx-auto px-4 py-20 lg:py-32">
            <div className="text-center max-w-5xl mx-auto">
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/30 dark:border-purple-800/30 mb-8 backdrop-blur-sm">
                <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-3 animate-pulse" />
                <span className="text-sm font-semibold text-purple-700 dark:text-purple-300 tracking-wide">
                  Welcome to the Future of Web Development
                </span>
              </div>

              <h1 className="text-6xl lg:text-8xl font-black bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 dark:from-slate-100 dark:via-purple-100 dark:to-slate-100 bg-clip-text text-transparent mb-8 leading-tight tracking-tight">
                Innovation
                <br />
                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-emerald-600 bg-clip-text text-transparent animate-gradient-x">
                  Unleashed
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed max-w-4xl mx-auto font-light">
                Discover cutting-edge web technologies through interactive
                demonstrations, stunning visualizations, and immersive
                experiences that push the boundaries of what's possible.
              </p>

              {/* Enhanced CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <button className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transform hover:-translate-y-1">
                  <span className="flex items-center gap-2">
                    Explore Now
                    <Sparkles className="w-4 h-4 group-hover:animate-spin" />
                  </span>
                </button>
                <button className="px-8 py-4 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
                  Learn More
                </button>
              </div>

              {/* Enhanced Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
                {[
                  { label: "Interactive Demos", value: "6+" },
                  { label: "Technologies", value: "15+" },
                  { label: "Animations", value: "50+" },
                  { label: "Performance", value: "99%" },
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Cards Section */}
        <div className="container mx-auto px-4 pb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              Explore Our
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {" "}
                Showcase
              </span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Dive into interactive experiences that demonstrate the power of
              modern web technologies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {navigationCards.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <Link key={index} href={card.href} className="group">
                  <Card
                    className={`h-full transition-all duration-500 hover:shadow-2xl hover:shadow-${card.shadowColor} hover:-translate-y-2 border-0 overflow-hidden bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm ${card.hoverShadowColor}`}
                  >
                    {/* Gradient Top Border */}
                    <div
                      className={`h-1 bg-gradient-to-r ${card.gradient} ${card.hoverGradient} transition-all duration-500 group-hover:h-2`}
                    />

                    {/* Card Content */}
                    <CardHeader className="pb-4 pt-6">
                      <div className="flex items-start space-x-4">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-r ${card.gradient} text-white shadow-lg ${card.shadowColor} group-hover:shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}
                        >
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-blue-600 dark:group-hover:from-slate-100 dark:group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300">
                            {card.title}
                          </CardTitle>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0">
                      <CardDescription className="text-slate-600 dark:text-slate-400 leading-relaxed text-base group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300">
                        {card.description}
                      </CardDescription>

                      {/* Hover Arrow */}
                      <div className="mt-4 flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                        Explore
                        <svg
                          className="w-4 h-4 ml-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {/* Enhanced Bottom CTA Section */}
          <div className="text-center mt-20 max-w-4xl mx-auto">
            <div className="relative p-12 rounded-3xl bg-gradient-to-br from-purple-50/80 via-blue-50/80 to-emerald-50/80 dark:from-purple-950/30 dark:via-blue-950/30 dark:to-emerald-950/30 border border-purple-100/50 dark:border-purple-800/30 backdrop-blur-sm overflow-hidden">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-blue-500/5 to-emerald-500/5 animate-pulse" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-blue-400/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-400/10 to-emerald-400/10 rounded-full blur-2xl" />

              <div className="relative z-10">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/30 dark:border-purple-700/30 mb-6">
                  <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 mr-2 animate-pulse" />
                  <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                    Start Your Journey
                  </span>
                </div>

                <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 dark:from-slate-100 dark:via-purple-100 dark:to-slate-100 bg-clip-text text-transparent mb-6">
                  Ready to Experience the Future?
                </h3>

                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
                  Each interactive showcase demonstrates cutting-edge web
                  technologies, creative animations, and innovative user
                  experiences that define modern web development.
                </p>

                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {navigationCards.map((card, index) => (
                    <span
                      key={index}
                      className={`group px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${card.gradient} text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer`}
                    >
                      <span className="flex items-center gap-2">
                        <card.icon className="w-4 h-4" />
                        {card.title}
                      </span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transform hover:-translate-y-1">
                    <span className="flex items-center gap-2">
                      Get Started
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </span>
                  </button>
                  <button className="px-8 py-4 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
                    View Documentation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
