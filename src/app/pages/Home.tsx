import { Link } from 'react-router-dom';
import {
  Sparkles,
  Zap,
  Shield,
  TrendingUp,
  Users,
  BarChart,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

import { Seo } from '../components/Seo';
import { WebsiteChatbot } from '../components/WebsiteChatbot';

export function Home() {
  const features = [
  import { ChatWidget } from '../components/chatbot';
      icon: Zap,
      title: 'Lightning Fast Automation',
      description:
        'Deploy AI agents that work 24/7 to automate repetitive tasks and boost productivity by 10x.',
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description:
        'Bank-level encryption and compliance with SOC 2, GDPR, and HIPAA standards.',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Infrastructure',
      description:
        'From startup to enterprise, our platform scales seamlessly with your growth.',
    },
    {
      icon: Users,
      title: 'Collaborative Workflows',
      description:
        'Enable your entire team to work together with AI-powered collaboration tools.',
    },
    {
      icon: BarChart,
      title: 'Advanced Analytics',
      description:
        'Get real-time insights and predictive analytics to make data-driven decisions.',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Intelligence',
      description:
        'Leverage cutting-edge machine learning models trained on billions of data points.',
    },
  ];

  const stats = [
    { value: '10M+', label: 'AI Tasks Automated' },
    { value: '50K+', label: 'Teams on Claritiy' },
    { value: '99.9%', label: 'SaaS Platform Uptime' },
    { value: '24/7', label: 'Global Support' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CTO at TechCorp',
      content:
        'Claritiy transformed our operations. We reduced manual work by 80% and increased efficiency dramatically.',
      avatar: 'SJ',
    },
    {
      name: 'Michael Chen',
      role: 'Founder of StartupX',
      content:
        'The AI agents are incredibly powerful. We automated our entire customer support workflow in days.',
      avatar: 'MC',
    },
    {
      name: 'Emily Rodriguez',
      role: 'VP of Operations',
      content:
        'Best investment we made this year. The ROI was visible within the first month of implementation.',
      avatar: 'ER',
    },
  ];

  const useCases = [
    {
      team: 'Customer Support',
      title: 'Resolve tickets automatically in every channel',
      result: '80% fewer repetitive tickets handled by humans',
      bullets: [
        'AI agents for chat, email, and WhatsApp',
        'Auto-triage, tagging, and routing',
        'Seamless Zendesk, Intercom, and Freshdesk integrations',
      ],
    },
    {
      team: 'Sales',
      title: 'Never drop a lead again',
      result: '3x more qualified opportunities per rep',
      bullets: [
        'AI SDR sequences across email and LinkedIn',
        'Lead scoring based on intent and fit',
        'Instant CRM updates in HubSpot and Salesforce',
      ],
    },
    {
      team: 'Marketing',
      title: 'Ship campaigns in days, not months',
      result: '10x faster campaign launches',
      bullets: [
        'AI-generated copy, assets, and landing flows',
        'Automated performance insights and weekly reports',
        'Native integrations with Meta, Google, and email tools',
      ],
    },
    {
      team: 'Operations',
      title: 'Standardize and automate every workflow',
      result: '95% of repetitive ops tasks automated',
      bullets: [
        'Approval flows, handoffs, and alerts',
        'Human-in-the-loop review for critical steps',
        'Audit-ready logs for every automation',
      ],
    },
    {
      team: 'Finance',
      title: 'Close the books in record time',
      result: '2x faster month-end close',
      bullets: [
        'Automated invoice and expense processing',
        'Reconciliation against bank and ERP data',
        'Custom rules for your compliance needs',
      ],
    },
    {
      team: 'Product & Growth',
      title: 'Turn product data into activation',
      result: '20% lift in trial-to-paid conversion',
      bullets: [
        'Usage-based lifecycle journeys',
        'Proactive churn-risk alerts to your team',
        'Self-serve playbooks for every cohort',
      ],
    },
  ];

  const integrations = [
    'Slack',
    'HubSpot',
    'Salesforce',
    'Zendesk',
    'Intercom',
    'Shopify',
    'Stripe',
    'Google Sheets',
    'Notion',
    'PostgreSQL',
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      badge: 'For early-stage teams',
      price: '$79',
      period: '/month',
      highlight: 'Perfect for validating AI automation in your first workflows.',
      features: [
        'Up to 5 active workflows',
        '10K AI automation actions / month',
        'Core integrations (Slack, Gmail, Sheets)',
        'Email support',
      ],
      featured: false,
    },
    {
      name: 'Growth',
      badge: 'Most popular',
      price: '$249',
      period: '/month',
      highlight: 'Scale AI agents and workflows across multiple teams and use cases.',
      features: [
        'Unlimited workflows',
        '100K AI automation actions / month',
        'Full integration library',
        'Role-based access control',
        'Priority support & onboarding',
      ],
      featured: true,
    },
    {
      name: 'Enterprise',
      badge: 'For large organizations',
      price: 'Let’s talk',
      period: '',
      highlight: 'Global automation platform with advanced security and compliance.',
      features: [
        'Custom action volume & SLAs',
        'SSO / SAML & SCIM',
        'Dedicated success manager',
        'Custom security review & DPA',
        'On-prem or VPC deployment options',
      ],
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Seo
        title="Claritiy | AI Automation SaaS Platform for Modern Teams"
        description="Claritiy is an AI automation SaaS platform that helps teams build no-code workflows, launch AI agents, and use ready-made templates to automate customer support, sales, and operations."
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 border-b border-black/10">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-orange-200/30 to-pink-200/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-purple-200/30 to-pink-200/30 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-black/10 mb-6">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span className="text-sm text-gray-700">
                  The AI automation OS for modern SaaS teams
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                Design. Deploy.
                <br className="hidden md:block" />
                <span className="whitespace-nowrap"> Scale with AI.</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-xl">
                Claritiy gives you an AI-native automation layer on top of your SaaS stack—no-code
                workflows, powerful agents, and real-time insights in a single enterprise-ready
                platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center mb-4">
                <Link to="/contact">
                  <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2 border border-black/10">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link to="/demos">
                  <button className="px-8 py-4 bg-white text-gray-700 rounded-full font-semibold border-2 border-black/10 hover:border-black/20 transition-colors">
                    Watch Interactive Demo
                  </button>
                </Link>
              </div>

              <p className="text-sm text-gray-500">
                No credit card required • SOC 2 ready • Onboard your first workflow in under 1 hour
              </p>
            </div>

            {/* Right: Interactive dashboard preview */}
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-orange-300/40 via-pink-300/40 to-purple-300/40 blur-3xl opacity-60" />

              <div className="relative rounded-3xl bg-white/80 backdrop-blur-xl border border-black/10 shadow-2xl p-6 space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">Live workspace</p>
                    <p className="text-sm font-semibold text-gray-900">Growth Ops · Global</p>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                  </div>
                </div>

                {/* Top metrics */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 text-white p-3 border border-black/10">
                    <p className="text-xs opacity-80 mb-1">Automation ROI</p>
                    <p className="text-xl font-bold">+312%</p>
                    <p className="text-[10px] mt-1 opacity-90">vs. last 90 days</p>
                  </div>
                  <div className="rounded-2xl bg-white border border-black/10 p-3">
                    <p className="text-xs text-gray-500 mb-1">Tickets auto-resolved</p>
                    <p className="text-lg font-semibold text-gray-900">18,420</p>
                    <p className="text-[11px] text-emerald-600">↑ 76% this week</p>
                  </div>
                  <div className="rounded-2xl bg-white border border-black/10 p-3">
                    <p className="text-xs text-gray-500 mb-1">Workflows live</p>
                    <p className="text-lg font-semibold text-gray-900">42</p>
                    <p className="text-[11px] text-gray-500">6 pending review</p>
                  </div>
                </div>

                {/* Middle: chart + events */}
                <div className="grid grid-cols-5 gap-4 items-stretch">
                  {/* Chart */}
                  <div className="col-span-3 rounded-2xl bg-gradient-to-br from-orange-50 to-pink-50 border border-black/10 p-3 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-semibold text-gray-700">Automation throughput</p>
                      <span className="text-[11px] text-gray-500">Last 7 days</span>
                    </div>
                    <div className="flex items-end gap-1.5 h-20">
                      {[20, 40, 55, 70, 90, 65, 80].map((height, idx) => (
                        <div
                          key={idx}
                          style={{ height: `${height}%` }}
                          className="flex-1 rounded-full bg-gradient-to-t from-orange-500 to-pink-500 border border-black/10"
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] text-gray-500">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                  </div>

                  {/* Events */}
                  <div className="col-span-2 flex flex-col gap-2">
                    {[
                      {
                        label: 'Lead scored 98 in HubSpot',
                        tag: 'Sales',
                        color: 'bg-emerald-100 text-emerald-700',
                      },
                      {
                        label: 'Customer support workflow · Resolved',
                        tag: 'Support',
                        color: 'bg-sky-100 text-sky-700',
                      },
                      {
                        label: 'Invoice exception routed to Finance',
                        tag: 'Finance',
                        color: 'bg-violet-100 text-violet-700',
                      },
                    ].map((event) => (
                      <div
                        key={event.label}
                        className="rounded-2xl bg-white border border-black/10 p-2.5 text-[11px] leading-snug"
                      >
                        <p className="text-gray-800 mb-1 line-clamp-2">{event.label}</p>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${event.color}`}
                        >
                          {event.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom: avatars row */}
                <div className="flex items-center justify-between pt-2 border-t border-black/10">
                  <div className="flex -space-x-2">
                    {['AT', 'PP', 'MJ', 'SR'].map((initials) => (
                      <div
                        key={initials}
                        className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-[11px] font-semibold text-white border-2 border-white"
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-500">
                    Your whole team collaborates in a single automation workspace.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center rounded-2xl border border-black/10 p-4 bg-white"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-pink-50 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Powerful Features for Modern Teams
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to automate, optimize, and scale your business operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-black/10"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                Built for Every Team
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl">
                Claritiy connects your SaaS stack so support, sales, marketing, ops, and finance can all
                orchestrate AI-powered workflows in a single automation platform.
              </p>
            </div>
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-2xl px-6 py-4 shadow-lg max-w-md border border-black/10">
              <p className="text-sm font-semibold uppercase tracking-wide mb-1">
                Proven business impact
              </p>
              <p className="text-base">
                Customers see an average{' '}
                <span className="font-bold">10x ROI in the first 90 days</span> of using Claritiy across
                their core teams.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase) => (
              <div
                key={useCase.team}
                className="relative bg-gradient-to-br from-orange-50 via-white to-pink-50 rounded-2xl p-6 border border-black/10 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-black/10 text-xs font-semibold text-orange-600 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500" />
                  {useCase.team}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{useCase.result}</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  {useCase.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 border-b border-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Connect Claritiy to Your Entire Stack
              </h2>
              <p className="text-white/80 max-w-xl">
                Plug Claritiy into the tools your teams already use. Trigger workflows from events in your CRM,
                helpdesk, product analytics, billing, and data warehouse.
              </p>
            </div>
            <div className="bg-white/10 border border-black/20 rounded-2xl px-5 py-4 text-sm text-white/90 max-w-sm">
              <p className="font-semibold mb-1">Enterprise-ready from day one</p>
              <p>
                SSO, role-based access control, audit logs, and granular permissions keep your AI automations
                secure and compliant.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {integrations.map((integration) => (
              <div
                key={integration}
                className="px-4 py-2 bg-white/10 rounded-full border border-black/20 text-sm text-white/90 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                {integration}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Plans that Grow with You
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start with a single workflow or roll out Claritiy as your global automation platform.
              Transparent pricing, usage-based scalability, and enterprise controls included.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-3xl border ${
                  tier.featured
                    ? 'border-transparent bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 p-[2px] shadow-2xl'
                    : 'border-black/10 bg-gradient-to-br from-orange-50 via-white to-pink-50 shadow-lg'
                }`}
              >
                <div className="h-full rounded-[22px] bg-white p-7 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                        {tier.badge}
                      </p>
                      <h3 className="text-xl font-semibold text-gray-900">{tier.name}</h3>
                    </div>
                    {tier.featured && (
                      <span className="px-3 py-1 text-[11px] font-semibold rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-sm">
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="mb-4">
                    <span className="text-3xl font-bold text-gray-900">{tier.price}</span>
                    {tier.period && (
                      <span className="text-sm text-gray-500 ml-1 align-middle">{tier.period}</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-6">{tier.highlight}</p>

                  <ul className="space-y-2 mb-6 text-sm text-gray-700">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Link to="/contact">
                      <button
                        className={`w-full py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 border border-black/10 ${
                          tier.featured
                            ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                        }`}
                      >
                        Talk to Sales
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Founders note */}
          <div className="mt-16 rounded-3xl bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 border border-black/10 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex -space-x-3">
              {['AT', 'PP', 'MJ', 'SR'].map((initials) => (
                <div
                  key={initials}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-sm font-semibold text-white border-2 border-white shadow-md"
                >
                  {initials}
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">
                A note from the founders
              </p>
              <p className="text-sm md:text-base text-gray-700 max-w-3xl">
                “We built Claritiy after years of watching teams duct-tape scripts, bots, and brittle
                workflows together. Our goal is simple: give every company an AI automation platform that
                feels beautiful, reliable, and powerful enough to run mission-critical operations.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Loved by Teams Worldwide
            </h2>
            <p className="text-xl text-gray-600">
              See what our customers have to say about Claritiy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-8 border border-black/10"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 border-t border-black/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Join thousands of companies already automating their workflows with Claritiy
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <button className="px-8 py-4 bg-white text-orange-600 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow border border-black/10">
                Start Free Trial
              </button>
            </Link>
            <Link to="/demos">
              <button className="px-8 py-4 bg-transparent text-white rounded-full font-semibold border-2 border-black hover:bg-white/10 transition-colors">
                Schedule a Demo
              </button>
            </Link>
          </div>
        </div>
      </section>

    {/* Floating Chatbot */}

    <WebsiteChatbot />
  </div>
 );
}

