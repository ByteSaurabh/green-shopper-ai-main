import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Recycle, Brain, BarChart3, Globe, TrendingDown, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import heroImage from "@/assets/hero-eco.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left" duration={0.8}>
              <div className="space-y-6">
                <div className="eco-badge eco-score-excellent w-fit">
                  <Leaf className="w-3 h-3" />
                  AI-Powered Sustainability
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Shop <span className="eco-gradient-text">Smarter</span>,
                  <br />
                  Live <span className="eco-gradient-text">Greener</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-md">
                  Smart AI recommendations for eco-friendly shopping. Discover sustainable alternatives to everyday products with our intelligent Eco Score system.
                </p>
                <div className="flex gap-3">
                  <Button size="lg" className="eco-gradient text-primary-foreground" asChild>
                    <Link to="/search">
                      Start Exploring <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/about">Learn More</Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" duration={0.8} delay={0.2}>
              <div className="relative">
                <img
                  src={heroImage}
                  alt="Eco-friendly sustainable shopping illustration"
                  className="w-full rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-4 -left-4 eco-card p-3 flex items-center gap-2 shadow-lg">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Avg. Carbon Saved</p>
                    <p className="text-sm font-bold text-foreground">65% Reduction</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">Why EcoSortAI?</h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Our platform combines AI intelligence with environmental science to help you make better choices.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, title: "AI-Powered", desc: "Smart recommendations using hybrid ML models" },
              { icon: Leaf, title: "Eco Scoring", desc: "Comprehensive sustainability ratings 0–10" },
              { icon: Recycle, title: "Green Alternatives", desc: "Find eco-friendly swaps for any product" },
              { icon: BarChart3, title: "Impact Insights", desc: "See your environmental impact at a glance" },
            ].map((f, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="eco-card p-6 text-center space-y-3 h-full">
                  <div className="w-12 h-12 rounded-xl eco-gradient flex items-center justify-center mx-auto">
                    <f.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground font-sans">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">How It Works</h2>
              <p className="text-muted-foreground max-w-lg mx-auto">Three simple steps to greener shopping</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Search", desc: "Enter any product you're looking for", icon: "🔍" },
              { step: "02", title: "Compare", desc: "AI analyzes eco scores and carbon impact", icon: "📊" },
              { step: "03", title: "Choose Green", desc: "Pick the sustainable alternative", icon: "🌱" },
            ].map((s, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="text-center space-y-4">
                  <div className="text-5xl">{s.icon}</div>
                  <div className="text-xs font-bold text-primary tracking-wider">{s.step}</div>
                  <h3 className="text-lg font-semibold text-foreground font-sans">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Impact */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">Sustainability Impact</h2>
              <p className="text-muted-foreground max-w-lg mx-auto">Every eco-friendly swap makes a difference</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: Globe, value: "10K+", label: "Products Analyzed" },
              { icon: TrendingDown, value: "65%", label: "Avg. Carbon Reduction" },
              { icon: Shield, value: "500+", label: "Eco Alternatives Found" },
            ].map((s, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="eco-card p-6 text-center space-y-2 h-full">
                  <s.icon className="w-8 h-8 text-primary mx-auto" />
                  <p className="text-3xl font-bold text-foreground">{s.value}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Impact examples */}
          <div className="mt-12 max-w-2xl mx-auto space-y-4">
            {[
              { from: "Plastic Bottle", to: "Steel Bottle", reduction: "65%" },
              { from: "Plastic Toothbrush", to: "Bamboo Toothbrush", reduction: "82%" },
              { from: "Chemical Cleaner", to: "Plant-Based Cleaner", reduction: "81%" },
            ].map((item, i) => (
              <ScrollReveal key={i} direction="left" delay={i * 0.1}>
                <div className="eco-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">{item.from}</span>
                    <ArrowRight className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{item.to}</span>
                  </div>
                  <span className="eco-badge eco-score-excellent">
                    <TrendingDown className="w-3 h-3" /> {item.reduction} less CO₂
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eco Score Explanation */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">Understanding Eco Score</h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Our Eco Score rates products from 0–10 based on four key environmental factors
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: TrendingDown, title: "Carbon Footprint", desc: "Total CO₂ emissions from production to disposal", weight: "30%" },
              { icon: Recycle, title: "Recyclability", desc: "How easily the product can be recycled or reused", weight: "25%" },
              { icon: Zap, title: "Energy Efficiency", desc: "Energy consumed during manufacturing and use", weight: "25%" },
              { icon: Leaf, title: "Sustainable Materials", desc: "Use of organic, renewable, or recycled materials", weight: "20%" },
            ].map((f, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="eco-card p-5 space-y-3 h-full">
                  <div className="flex items-center justify-between">
                    <f.icon className="w-6 h-6 text-primary" />
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">{f.weight}</span>
                  </div>
                  <h3 className="font-semibold text-foreground font-sans text-sm">{f.title}</h3>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <div className="mt-10 max-w-md mx-auto eco-card p-6 space-y-4">
              <h4 className="text-sm font-semibold text-foreground text-center font-sans">Eco Score Meter</h4>
              <div className="h-4 rounded-full overflow-hidden flex">
                <div className="flex-1 bg-eco-bad" />
                <div className="flex-1 bg-eco-poor" />
                <div className="flex-1 bg-eco-moderate" />
                <div className="flex-1 bg-eco-good" />
                <div className="flex-1 bg-eco-excellent" />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0 – Poor</span>
                <span>5 – Moderate</span>
                <span>10 – Excellent</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <ScrollReveal>
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="eco-gradient rounded-2xl p-10 text-center space-y-4">
              <h2 className="text-3xl font-bold text-primary-foreground">Ready to Shop Sustainably?</h2>
              <p className="text-primary-foreground/80 max-w-md mx-auto">
                Start discovering eco-friendly alternatives to your everyday products today.
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/search">
                  Start Exploring <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <Footer />
    </div>
  );
};

export default Index;
