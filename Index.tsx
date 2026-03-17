import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bot, MessageSquare, Phone, ArrowRight, ShoppingCart, Building2, Heart, Landmark, Briefcase, Hotel, Store } from "lucide-react";
import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";

const stats = [
  { value: "10,000+", label: "Hours Saved Monthly" },
  { value: "85%", label: "Faster Response Times" },
  { value: "60%", label: "Cost Reduction Average" },
];

const industries = [
  { name: "E-commerce", icon: ShoppingCart, href: "/industries/ecommerce" },
  { name: "Real Estate", icon: Building2, href: "/industries/real-estate" },
  { name: "Healthcare", icon: Heart, href: "/industries/healthcare" },
  { name: "Financial Services", icon: Landmark, href: "/industries/financial-services" },
  { name: "Professional Services", icon: Briefcase, href: "/industries/professional-services" },
  { name: "Hospitality", icon: Hotel, href: "/industries/hospitality" },
  { name: "Retail", icon: Store, href: "/industries/retail" },
];

const steps = [
  { num: "01", title: "Discovery Call", desc: "We understand your unique challenges and goals" },
  { num: "02", title: "Custom Strategy", desc: "We design an AI solution tailored to your business" },
  { num: "03", title: "Seamless Integration", desc: "We implement and integrate with your existing systems" },
  { num: "04", title: "Ongoing Support", desc: "We optimize and support your AI as your business grows" },
];

export default function HomePage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary max-w-4xl mx-auto"
          >
            AI Solutions That Actually Work for Your Business
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Automate customer interactions, streamline operations, and scale your business with intelligent AI agents—without the complexity.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/demo" className="btn-primary">Book a Free Demo</Link>
            <Link to="/solutions/ai-automation" className="btn-secondary">View Solutions</Link>
          </motion.div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="Transform Your Business Operations in Three Ways" />
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard icon={Bot} title="AI Automation" description="Eliminate repetitive tasks, reduce errors, and scale operations without proportional hiring." href="/solutions/ai-automation" />
            <ServiceCard icon={MessageSquare} title="AI Chatbots" description="Engage customers 24/7 across every channel with intelligent, context-aware chatbots." href="/solutions/ai-chatbots" />
            <ServiceCard icon={Phone} title="AI Voice Agents" description="Handle calls, qualify leads, and book appointments with human-like AI voice agents." href="/solutions/ai-voice-agents" />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading title="Trusted by Businesses Worldwide" subtitle="Serving clients in 12+ countries with measurable results" />
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 bg-card rounded-card border border-border"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary">{s.value}</div>
                <div className="mt-2 text-muted-foreground font-medium">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="Built for Your Industry" subtitle="Specialized AI solutions tailored to your sector's unique challenges" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={ind.href} className="service-card flex flex-col items-center text-center p-6 group">
                  <ind.icon className="text-primary mb-3" size={28} />
                  <span className="font-medium text-sm">{ind.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading title="How It Works" subtitle="From discovery to deployment in four simple steps" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-bold text-primary/10">{step.num}</div>
                <h3 className="text-lg font-semibold mt-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <h2 className="text-primary-foreground">Ready to See What AI Can Do for You?</h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Book a free consultation and get a custom AI strategy for your business.
          </p>
          <div className="mt-8">
            <Link to="/demo" className="btn-white">Book a Free Demo</Link>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/60">No commitment required. See results in our first call.</p>
        </div>
      </section>
    </Layout>
  );
}
