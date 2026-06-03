"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Gauge, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Updates",
          id: "#updates",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="ForexPro Insights"
      button={{
        text: "Join Now",
        href: "#pricing",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="ForexPro Insights"
      description="Master your trading journey with expert guidance, VIP signals, and comprehensive resources for consistent profitability. Your success starts here."
      buttons={[
        {
          text: "Explore Services",
          href: "#features",
        },
        {
          text: "View Plans",
          href: "#pricing",
        },
      ]}
      buttonAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/wooden-library-campus-with-huge-database-collection-study-books_482257-127027.jpg"
      imageAlt="Modern trading desk with live forex charts"
      showDimOverlay={true}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Empowering Your Forex Success",
        },
      ]}
      buttons={[
        {
          text: "Meet Our Team",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "mentorship",
          title: "Expert Mentorship Programs",
          author: "ForexPro Insights",
          description: "Receive personalized 1-on-1 coaching and group sessions to sharpen your trading skills and strategy.",
          tags: [
            "Guidance",
            "Strategy",
            "Coaching",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-group-professionals-review-files-performance-metrics-using-projections-budgeting_482257-136482.jpg",
          imageAlt: "Mentor guiding a student through forex charts",
        },
        {
          id: "signals",
          title: "VIP Trading Signals",
          author: "ForexPro Signals Team",
          description: "Access real-time, high-probability entry and exit signals directly to your device for informed trading decisions.",
          tags: [
            "Real-time",
            "Accuracy",
            "Premium",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/dumbbell-barbell-smartphone-blank-screen-template-abstract-trendy-fashionable-mockup-3d-rendering-blank-phone-mobile-app_460848-8264.jpg",
          imageAlt: "Smartphone displaying forex trading signals",
        },
        {
          id: "management",
          title: "Professional Account Management",
          author: "ForexPro Management",
          description: "Let our experienced traders manage your forex portfolio for consistent growth and reduced risk.",
          tags: [
            "Managed",
            "Growth",
            "Secure",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/customers-writing-signature-contract-entering-partnership-with-agent_482257-101263.jpg",
          imageAlt: "Chart showing growth in a managed account",
        },
        {
          id: "courses",
          title: "Comprehensive Trading Courses",
          author: "ForexPro Academy",
          description: "From beginner to advanced, our structured courses provide in-depth knowledge and practical strategies.",
          tags: [
            "Education",
            "Skills",
            "Learning",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/forex-stock-exchange-graph-global-business-concept_53876-122761.jpg",
          imageAlt: "Laptop displaying an online forex trading course",
        },
      ]}
      title="Our Core Services & Courses"
      description="Unlock your trading potential with our tailored programs, advanced signals, and extensive learning materials."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "years",
          icon: Gauge,
          title: "Years of Experience",
          value: "10+",
        },
        {
          id: "profit",
          icon: TrendingUp,
          title: "Average Monthly Profit",
          value: "15%",
        },
        {
          id: "clients",
          icon: Users,
          title: "Satisfied Clients",
          value: "500+",
        },
      ]}
      title="Proven Performance & Growth"
      description="Our track record speaks for itself, reflecting consistent client success and robust market performance."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "starter",
          title: "Starter Trader",
          price: "$99",
          period: "per month",
          features: [
            "Weekly Market Updates",
            "Access to Basic Courses",
            "Community Discord Channel",
            "Email Support",
          ],
          button: {
            text: "Start Now",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-lock-with-credit-cards-top-laptop_23-2148578118.jpg",
          imageAlt: "Digital payment methods for forex plans",
        },
        {
          id: "vip",
          title: "VIP Trader",
          price: "$299",
          period: "per month",
          features: [
            "All Starter features",
            "Daily VIP Signals",
            "Advanced Mentorship Access",
            "Priority Support",
            "Exclusive Webinars",
          ],
          button: {
            text: "Go VIP",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/mobile-phone-screen-product-showcase_53876-98293.jpg",
          imageAlt: "Digital payment methods for forex plans",
        },
        {
          id: "pro",
          title: "Pro Elite",
          price: "$999",
          period: "per month",
          features: [
            "All VIP features",
            "Dedicated Account Manager",
            "Personalized Strategy Development",
            "1-on-1 Coaching Sessions",
            "Exclusive Alpha Signals",
          ],
          button: {
            text: "Contact for Pro",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-keyboard-with-credit-cards-lock_23-2148578098.jpg",
          imageAlt: "Digital payment methods for forex plans",
        },
      ]}
      title="Flexible Plans to Boost Your Trading"
      description="Choose the subscription that best fits your goals. Secure payments via PayPal and leading cryptocurrencies."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Marcus A.",
          role: "Full-Time Trader",
          testimonial: "The mentorship program was a game-changer for my strategy. My consistency and profitability have soared!",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-men-talking-about-work_329181-13538.jpg",
          imageAlt: "Marcus A.",
        },
        {
          id: "2",
          name: "Sophie L.",
          role: "Investor",
          testimonial: "VIP signals are incredibly accurate and save me hours of analysis. Highly recommended for busy professionals.",
          imageSrc: "http://img.b2bpic.net/free-photo/excited-young-businesswoman-looking-digital-tablet_23-2147857226.jpg",
          imageAlt: "Sophie L.",
        },
        {
          id: "3",
          name: "David K.",
          role: "Account Holder",
          testimonial: "Account management gave me peace of mind and consistent returns without active trading. Excellent service.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-middle-aged-business-leader-window_1262-5388.jpg",
          imageAlt: "David K.",
        },
        {
          id: "4",
          name: "Elena R.",
          role: "Aspiring Trader",
          testimonial: "The courses are easy to understand and packed with actionable insights. I finally feel confident in my trading.",
          imageSrc: "http://img.b2bpic.net/free-photo/real-professional-smiling-businesswoman-looking-confident-determined-face-expression-standing-suit-white-background_1258-122910.jpg",
          imageAlt: "Elena R.",
        },
        {
          id: "5",
          name: "John D.",
          role: "Experienced Trader",
          testimonial: "ForexPro Insights offers truly valuable resources. Their market updates are spot-on, helping me refine my positions.",
          imageSrc: "http://img.b2bpic.net/free-photo/furious-businessman-has-received-bad-news_1262-3011.jpg",
          imageAlt: "John D.",
        },
        {
          id: "6",
          name: "Maria G.",
          role: "Student",
          testimonial: "I appreciate the detailed explanations and prompt support. It's rare to find such a dedicated and professional team.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-girl-white-blazer-looks-winks_114579-18692.jpg",
          imageAlt: "Maria G.",
        },
      ]}
      title="What Our Clients Say"
      description="Hear directly from traders who have transformed their results with ForexPro Insights."
    />
  </div>

  <div id="updates" data-section="updates">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      title="Latest Trading Updates & Insights"
      description="Stay ahead of the curve with our expert analysis, market forecasts, and educational articles."
      blogs={[
        {
          id: "update-1",
          category: "Market Analysis",
          title: "USD/JPY: Key Levels to Watch This Week",
          excerpt: "Our analysts break down the crucial support and resistance zones for the upcoming trading week.",
          imageSrc: "http://img.b2bpic.net/free-photo/creative-workspace-desk-with-notebook_1384-35.jpg",
          imageAlt: "Forex chart with USD/JPY currency pair",
        },
        {
          id: "update-2",
          category: "Strategy",
          title: "Mastering Price Action: Advanced Techniques",
          excerpt: "Dive deep into advanced price action strategies to identify high-probability trading setups.",
          imageSrc: "http://img.b2bpic.net/free-photo/working-with-financial-reports_1098-19833.jpg",
          imageAlt: "Bullish trend chart",
        },
        {
          id: "update-3",
          category: "Education",
          title: "Understanding Forex Volatility Indicators",
          excerpt: "A comprehensive guide to using volatility indicators to manage risk and spot opportunities.",
          imageSrc: "http://img.b2bpic.net/free-photo/broker-office-assisting-family-with-ipo-forex-portfolio-management_482257-100060.jpg",
          imageAlt: "Global financial data flow",
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "How do I subscribe to your VIP signals?",
          content: "You can subscribe directly through our Pricing section. Select your desired plan, choose PayPal or crypto, and follow the simple steps.",
        },
        {
          id: "faq-2",
          title: "What payment methods do you accept?",
          content: "We accept major credit cards via PayPal, as well as a variety of cryptocurrencies for seamless and secure transactions.",
        },
        {
          id: "faq-3",
          title: "Can I access courses after my subscription ends?",
          content: "Access to courses and other premium content is active throughout your subscription period. Some basic materials may remain accessible.",
        },
        {
          id: "faq-4",
          title: "How do I connect with other clients?",
          content: "Our community Discord server is the best place to connect with fellow traders and receive direct updates from our team.",
        },
        {
          id: "faq-5",
          title: "Is account management suitable for beginners?",
          content: "Our account management services are designed for all levels, providing professional oversight whether you're new or experienced. Consult with us for personalized advice.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/call-center-team-leader-going-paperwork-files_482257-125970.jpg"
      imageAlt="Customer support chat icon"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Find answers to common questions about our services, plans, and trading approach."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in Touch"
      title="Ready to Elevate Your Trading?"
      description="Join our community and start your journey towards consistent profitability. Connect with us on Discord, Facebook, or Twitter."
      buttons={[
        {
          text: "Contact Us",
          href: "#",
        },
        {
          text: "Join Discord",
          href: "https://discord.gg/forexpro",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Mentorship",
              href: "#features",
            },
            {
              label: "VIP Signals",
              href: "#features",
            },
            {
              label: "Account Management",
              href: "#features",
            },
            {
              label: "Trading Courses",
              href: "#features",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Blog",
              href: "#updates",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Discord",
              href: "https://discord.gg/forexpro",
            },
            {
              label: "Facebook",
              href: "https://facebook.com/forexpro",
            },
            {
              label: "Twitter",
              href: "https://twitter.com/forexpro",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 ForexPro Insights. All rights reserved."
      bottomRightText="Disclaimer: Trading involves risk."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
