import { Pickaxe, Smartphone, BarChart3, Shield, Zap } from "lucide-react";
import React, { useState, useEffect } from "react";

export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="main-bg text-white min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 lg:px-10 py-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="z-10">
            <h1 className="text-6xl lg:text-7xl font-bold mb-6 gradient-heading leading-tight">
              Dahab Mining App
            </h1>

            <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-white">
              Explore Digital Bitcoin Miners From Your Phone
            </h2>

            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Dahab makes modern Bitcoin mining simple and accessible. With the Dahab Mining App,
              you can explore real mining hardware running inside our UAE and Ethiopia facilities –
              all from your mobile device.
            </p>

            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              No technical setup. No equipment needed. Just a clear and easy way to understand and
              manage digital mining tools.
            </p>

            {/* CTA Buttons */}
            <div className="flex  sm:flex-row flex-row gap-6">
              <a
                href="https://play.google.com/store/apps/details?id=com.dahabminers.dahb&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/playstore.png"
                  className="w-48 h-auto cursor-pointer hover:scale-105 transition-transform duration-300"
                  alt="Play Store"
                />
              </a>
              <a
                href="https://apps.apple.com/il/app/dahab-mining/id6752802798"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/appstore.png"
                  className="w-48 h-auto cursor-pointer hover:scale-105 transition-transform duration-300"
                  alt="App Store"
                />
              </a>
            </div>
          </div>

          {/* Right - Mobile Phone Frame with App Screenshot */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-96 h-full">
              <img src="/hero-mobile.png" alt="Dahab Mining App Screen" className="w-full h-full" />
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-20 -left-40 w-80 h-80 gradient-bg rounded-full mix-blend-screen opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 -right-40 w-80 h-80 gradient-bg rounded-full mix-blend-screen opacity-20 blur-3xl"></div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

      {/* How It Works */}
      <section className="px-6 lg:px-10 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 gradient-heading">How It Works</h2>
          <p className="text-gray-400 text-lg">Three simple steps to start mining</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="group relative">
            <div className="absolute -inset-1 gradient-bg rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur-xl"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 group-hover:border-cyan-500/50 transition">
              <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mb-6 font-bold text-2xl">
                <Pickaxe size={28} />
              </div>
              <h3 className="font-bold text-2xl mb-3">Real Miners Hosted in Secure Facilities</h3>
              <p className="text-gray-400 leading-relaxed">
                Dahab operates physical mining machines in professionally managed data centers with
                controlled cooling, stable power, and round-the-clock monitoring.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="group relative">
            <div className="absolute -inset-1 gradient-bg rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur-xl"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 group-hover:border-cyan-500/50 transition">
              <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mb-6 font-bold text-2xl">
                <Smartphone size={28} />
              </div>
              <h3 className="font-bold text-2xl mb-3">Digital Access Through the App</h3>
              <p className="text-gray-400 leading-relaxed">
                Inside the app, you can explore digital miners that correspond to real hardware
                hosted in our facilities. View details, capacity, and activity directly from your
                phone.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="group relative">
            <div className="absolute -inset-1 gradient-bg rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur-xl"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 group-hover:border-cyan-500/50 transition">
              <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mb-6 font-bold text-2xl">
                <BarChart3 size={28} />
              </div>
              <h3 className="font-bold text-2xl mb-3">Simple and Transparent Dashboard</h3>
              <p className="text-gray-400 leading-relaxed">
                Track miner information, view technical specifications, and manage your selections
                in an intuitive interface designed for beginners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

      {/* Key Features */}
      <section className="px-6 lg:px-10 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 gradient-heading">Key Features of the App</h2>
          <p className="text-gray-400 text-lg">Everything you need in one powerful app</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[
            {
              title: "Explore Digital Miners",
              desc: "View available miners instantly, along with hardware specifications and hosting details.",
              icon: Smartphone,
            },
            {
              title: "Real Mining Infrastructure",
              desc: "All miners are backed by actual machines running in our Abu Dhabi and Ethiopia centers.",
              icon: Shield,
            },
            {
              title: "Full Control in One App",
              desc: "Access your dashboard, view miner activity, and manage your settings easily.",
              icon: BarChart3,
            },
            {
              title: "Beginner-Friendly Experience",
              desc: "No prior mining knowledge is required – everything is structured in a simple, clear format.",
              icon: Zap,
            },
          ].map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={idx}
                className="group flex gap-4 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/50 hover:bg-gradient-to-br hover:from-gray-900/50 hover:to-gray-800/50 transition"
              >
                <div className="w-12 h-12 rounded-lg gradient-bg flex-shrink-0 flex items-center justify-center">
                  <IconComponent size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 group-hover:gradient-heading">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

      {/* Who Is It For */}
      <section className="px-6 lg:px-10 py-24 max-w-5xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-8 gradient-heading">Who Is the App For?</h2>

        <p className="text-xl text-gray-300 leading-relaxed mb-6">
          Whether you're curious about Bitcoin mining, want to understand how modern mining
          technology works, or want to explore miners without handling physical equipment – the
          Dahab App gives you a streamlined and transparent experience.
        </p>

        <p className="text-xl text-gray-400 leading-relaxed">
          The app is built to help you learn, explore, and manage digital miners from anywhere.
        </p>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

      {/* Final CTA */}
      <section className="px-6 lg:px-10 py-32 max-w-6xl mx-auto text-center relative overflow-hidden">
        <div className="absolute -inset-20  rounded-full mix-blend-screen opacity-15 blur-3xl"></div>
        <div className="absolute top-0 right-0 w-96 h-96  rounded-full mix-blend-screen opacity-10 blur-3xl"></div>

        <div className="relative z-10">
          <h2 className="text-5xl lg:text-6xl font-bold mb-6 gradient-heading">
            Get the Dahab Mining App
          </h2>

          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Stay connected to real mining technology with full visibility and control – anytime,
            anywhere.
          </p>

          <div className="flex flex-row sm:flex-row justify-center gap-8">
            <a
              href="https://play.google.com/store/apps/details?id=com.dahabminers.dahb&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/playstore.png"
                className="w-56 h-auto cursor-pointer hover:scale-110 transition-transform duration-300"
                alt="Play Store"
              />
            </a>
            <a
              href="https://apps.apple.com/il/app/dahab-mining/id6752802798"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/appstore.png"
                className="w-56 h-auto cursor-pointer hover:scale-110 transition-transform duration-300"
                alt="App Store"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-700 py-8 text-center">
        <p className="text-gray-400 text-sm">© 2025 Dahab Mining. All rights reserved.</p>
      </footer>
    </div>
  );
}
