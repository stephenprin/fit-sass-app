"use client";

import Image from "next/image";
import {
  Dumbbell,
  Heart,
  Bike,
  Flame,
  Zap,
  MapPin,
  Check,
  ArrowRight,
  Sparkles,
  Users,
  Building2,
  Map,
  Calendar,
} from "lucide-react";
import {
  TIER_PRICING,
  TIER_DISPLAY_NAMES,
  TIER_DESCRIPTIONS,
  TIER_ACCESS,
  TIER_FEATURES,
  FREE_TRIAL_DAYS,
  type Tier,
} from "@/lib/constants/subscription"
import { SignedIn, SignedOut, SignUpButton } from "@clerk/nextjs";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";


const categories = [
  { name: "Yoga", icon: Heart, classes: "2,400+", color: "text-rose-500" },
  { name: "HIIT", icon: Flame, classes: "1,800+", color: "text-orange-500" },
  { name: "Cycling", icon: Bike, classes: "950+", color: "text-amber-500" },
  {
    name: "Strength",
    icon: Dumbbell,
    classes: "3,200+",
    color: "text-red-500",
  },
  {
    name: "Pilates",
    icon: Sparkles,
    classes: "1,100+",
    color: "text-pink-500",
  },
  { name: "Boxing", icon: Zap, classes: "720+", color: "text-orange-600" },
];

const stats = [
  { value: "10,000+", label: "Classes Available", icon: Calendar },
  { value: "500+", label: "Partner Studios", icon: Building2 },
  { value: "50,000+", label: "Active Members", icon: Users },
  { value: "25+", label: "Cities", icon: Map },
];

const steps = [
  {
    number: "01",
    title: "Choose Your Plan",
    description:
      "Select a membership that fits your lifestyle. Start with a free trial.",
  },
  {
    number: "02",
    title: "Book Any Class",
    description:
      "Browse thousands of classes and book instantly at studios near you.",
  },
  {
    number: "03",
    title: "Show Up & Sweat",
    description:
      "Check in, work out, and track your progress. It's that simple.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        
        <div className="container relative mx-auto px-4 pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                {FREE_TRIAL_DAYS}-day free trial • No credit card required
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
            >
              Your Fitness Journey
              <br />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-primary"
              >
                Starts Here
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl leading-relaxed"
            >
              One membership. Thousands of classes. Unlimited possibilities.
              <br className="hidden md:block" />
              From yoga to boxing, find your perfect workout at studios near you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start gap-4 mb-16"
            >
              <SignedOut>
                <SignUpButton mode="modal">
                  <Button size="lg" className="text-base px-8 h-12">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Button
                  size="lg"
                  className="text-base px-8 h-12"
                  asChild
                >
                  <Link href="/classes">
                    Browse Classes
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </SignedIn>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col gap-2"
                >
                  <stat.icon className="w-5 h-5 text-muted-foreground mb-1" />
                  <div className="text-3xl md:text-4xl font-bold">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Find Your Perfect Workout
          </h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            From high-intensity training to mindful movement, explore classes that match your fitness goals.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto"
        >
          {categories.map((category) => (
            <motion.div
              key={category.name}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-6 rounded-2xl border bg-card hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-lg"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-muted mb-4 ${category.color}`}
              >
                <category.icon className="w-6 h-6" />
              </motion.div>
              <h3 className="font-semibold text-base mb-1">{category.name}</h3>
              <p className="text-xs text-muted-foreground">
                {category.classes} classes
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="border-y bg-muted/30 py-24 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              Getting started is easy. You'll be booking your first class in minutes.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, type: "spring", stiffness: 200 }}
                    className="relative mb-6"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                    />
                    <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary text-2xl font-bold border-2 border-primary/20">
                      {step.number}
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            Choose the plan that fits your fitness routine. All plans include a {FREE_TRIAL_DAYS}-day free trial.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {(["basic", "performance", "champion"] as Tier[]).map((tier, index) => {
            const isPopular = tier === "performance";
            return (
              <motion.div
                key={tier}
                variants={itemVariants}
                whileHover={{ y: -8, scale: isPopular ? 1.03 : 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card
                  className={`relative transition-all duration-300 ${
                    isPopular
                      ? "border-primary/50 shadow-xl ring-2 ring-primary/20"
                      : "hover:shadow-lg hover:border-primary/30"
                  }`}
                >
                  {isPopular && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="absolute -top-3 left-1/2 -translate-x-1/2"
                    >
                      <Badge className="px-3 py-1 text-xs font-semibold">
                        Most Popular
                      </Badge>
                    </motion.div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl font-bold">
                      {TIER_DISPLAY_NAMES[tier]}
                    </CardTitle>
                    <CardDescription className="mt-2">{TIER_DESCRIPTIONS[tier]}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="mb-6">
                      <span className="text-5xl font-bold">
                        ${TIER_PRICING[tier].monthly}
                      </span>
                      <span className="text-muted-foreground ml-1">/month</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6">
                      {TIER_ACCESS[tier]}
                    </p>
                    <ul className="space-y-3 text-left">
                      {TIER_FEATURES[tier].map((feature, featureIndex) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + featureIndex * 0.1 }}
                          className="flex items-start gap-3 text-sm"
                        >
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="pt-4">
                    <SignedOut>
                      <SignUpButton mode="modal">
                        <Button
                          className="w-full h-11"
                          variant={isPopular ? "default" : "outline"}
                        >
                          Start Free Trial
                        </Button>
                      </SignUpButton>
                    </SignedOut>
                    <SignedIn>
                      <Button
                        className="w-full h-11"
                        variant={isPopular ? "default" : "outline"}
                        asChild
                      >
                        <Link href="/upgrade">Choose Plan</Link>
                      </Button>
                    </SignedIn>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-muted-foreground mt-12"
        >
          All plans include a {FREE_TRIAL_DAYS}-day free trial. Cancel anytime. No commitment.
        </motion.p>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden border-y bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_70%)",
              "radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.15),transparent_70%)",
              "radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_70%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />

        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to Transform Your Fitness?
            </h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join 50,000+ members who've discovered a better way to stay fit.
              Start your {FREE_TRIAL_DAYS}-day free trial today.
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <SignedOut>
                <SignUpButton mode="modal">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="text-base px-8 h-12 font-semibold"
                  >
                    Get Started Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-base px-8 h-12 font-semibold"
                  asChild
                >
                  <Link href="/classes">
                    Browse Classes
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </SignedIn>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap items-center justify-center gap-8 mt-12 text-sm opacity-90"
            >
              <motion.div variants={itemVariants} className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                <span>{FREE_TRIAL_DAYS}-day free trial</span>
              </motion.div>
              <motion.div variants={itemVariants} className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                <span>Cancel anytime</span>
              </motion.div>
              <motion.div variants={itemVariants} className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                <span>No commitment</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              <Link
                href="/classes"
                className="hover:text-foreground transition-colors"
              >
                Classes
              </Link>
              <Link 
                href="/map" 
                className="hover:text-foreground transition-colors"
              >
                Studios
              </Link>
              <Link
                href="/upgrade"
                className="hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Fitnet. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
