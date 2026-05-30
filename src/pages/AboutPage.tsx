import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Brain, Leaf, BarChart3, Globe, Cpu, Layers, Target, Users } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4 text-center space-y-4">
          <div className="eco-badge eco-score-excellent w-fit mx-auto">
            <Leaf className="w-3 h-3" /> About the Project
          </div>
          <h1 className="text-4xl font-bold text-foreground">About EcoSortAI</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            An AI-powered recommendation system that helps consumers make environmentally conscious purchasing decisions by suggesting sustainable product alternatives.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
              <p className="text-muted-foreground">
                EcoSortAI aims to bridge the gap between consumer convenience and environmental responsibility. We believe that every purchase decision can contribute to a greener planet.
              </p>
              <p className="text-muted-foreground">
                By leveraging artificial intelligence and environmental science, we make it easy for anyone to discover and choose sustainable alternatives to everyday products.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Target, label: "Promote Sustainability" },
                { icon: Users, label: "Empower Consumers" },
                { icon: Globe, label: "Reduce Carbon Impact" },
                { icon: Leaf, label: "Green Alternatives" },
              ].map((item, i) => (
                <div key={i} className="eco-card p-4 text-center space-y-2">
                  <item.icon className="w-6 h-6 text-primary mx-auto" />
                  <p className="text-xs font-medium text-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Technologies Used</h2>
            <p className="text-muted-foreground">Built with cutting-edge AI and sustainability science</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Brain, title: "Machine Learning", desc: "Content-based and collaborative filtering models for product recommendations" },
              { icon: Layers, title: "Hybrid Recommendation", desc: "Combines multiple AI approaches for accurate eco-friendly suggestions" },
              { icon: BarChart3, title: "Eco Score Algorithm", desc: "Multi-factor scoring system analyzing carbon, recyclability, energy, and materials" },
              { icon: Cpu, title: "NLP Processing", desc: "Natural language processing for understanding product descriptions and reviews" },
            ].map((t, i) => (
              <div key={i} className="eco-card p-6 space-y-3">
                <div className="w-10 h-10 rounded-lg eco-gradient flex items-center justify-center">
                  <t.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground font-sans text-sm">{t.title}</h3>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Eco Score Works */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">The Eco Score System</h2>
          <div className="space-y-6">
            {[
              { factor: "Carbon Footprint", weight: 30, desc: "Measures total greenhouse gas emissions from raw material extraction through disposal" },
              { factor: "Recyclability", weight: 25, desc: "Evaluates how easily the product and its packaging can be recycled or composted" },
              { factor: "Energy Efficiency", weight: 25, desc: "Assesses energy consumed during manufacturing, transportation, and product use" },
              { factor: "Sustainable Materials", weight: 20, desc: "Rates the use of organic, renewable, biodegradable, or recycled materials" },
            ].map((item, i) => (
              <div key={i} className="eco-card p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary">{item.weight}%</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground font-sans">{item.factor}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
