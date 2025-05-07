import React from "react";
import { Helmet } from "react-helmet";

export default function LandingPage() {
  return (
    <main className="bg-[#102A43] text-white min-h-screen font-sans">
      <Helmet>
        <title>ArchitectGPT – AI System Design Assistant</title>
        <meta name="description" content="Generate intelligent system architecture, stack suggestions, and cloud cost estimates with AI." />
        <meta property="og:title" content="ArchitectGPT – AI System Design Assistant" />
        <meta property="og:description" content="Generate intelligent system architecture, stack suggestions, and cloud cost estimates with AI." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ArchitectGPT – AI System Design Assistant" />
        <meta name="twitter:description" content="Generate intelligent system architecture, stack suggestions, and cloud cost estimates with AI." />
      </Helmet>

      {/* Hero Section */}
      <header className="text-center px-6 py-24">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">ArchitectGPT</h1>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-8">
          AI-powered system design assistant for software architects. Generate scalable architecture diagrams, tech stacks, and cloud cost estimates — all from a single prompt.
        </p>
        <button className="bg-[#3AB0FF] text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-md hover:bg-[#329fdc] transition">
          Get Started
        </button>
        <p className="mt-12 text-sm text-slate-300">
          Trusted by dev leads, architects, and CTOs worldwide
        </p>
      </header>

      {/* Features Section */}
      <section className="bg-white text-[#102A43] py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Why ArchitectGPT?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <article>
            <h3 className="text-xl font-semibold mb-2">Prompt-based System Design</h3>
            <p>Generate complete architecture diagrams from a single use-case prompt.</p>
          </article>
          <article>
            <h3 className="text-xl font-semibold mb-2">Stack & Cost Recommendations</h3>
            <p>Smart suggestions for backend/frontend tools and cloud cost estimates.</p>
          </article>
          <article>
            <h3 className="text-xl font-semibold mb-2">Compliance & Export Tools</h3>
            <p>Get flagged risks and export architecture to Notion, Jira, or PDF instantly.</p>
          </article>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="bg-[#F0F4F8] text-[#102A43] py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">See ArchitectGPT in Action</h2>
        <p className="text-lg mb-8 max-w-xl mx-auto">
          Watch a quick walkthrough of how ArchitectGPT generates full system architecture from a simple prompt.
        </p>
        <div className="max-w-3xl mx-auto">
          <iframe
            className="w-full aspect-video rounded-xl shadow-lg"
            src="https://www.youtube.com/watch?reload=9&v=h7zb0Y2eoUQ&feature=youtu.be"
            title="ArchitectGPT Demo"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            aria-label="Demo video walkthrough for ArchitectGPT"
          ></iframe>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="bg-white text-[#102A43] py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Built for the Architects of Tomorrow</h2>
        <p className="text-lg max-w-2xl mx-auto mb-12">
          ArchitectGPT gives every engineering team the power to move faster and design smarter — no guesswork, no manual diagrams, just intelligent AI-driven architecture.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <div className="bg-[#F0F4F8] rounded-lg shadow-md p-6 max-w-xs">
            <h4 className="text-xl font-semibold mb-2">Instant Architecture</h4>
            <p>From prompt to production-ready diagrams in seconds.</p>
          </div>
          <div className="bg-[#F0F4F8] rounded-lg shadow-md p-6 max-w-xs">
            <h4 className="text-xl font-semibold mb-2">AI You Can Trust</h4>
            <p>Backed by expert-reviewed patterns and compliance rules.</p>
          </div>
          <div className="bg-[#F0F4F8] rounded-lg shadow-md p-6 max-w-xs">
            <h4 className="text-xl font-semibold mb-2">Made for Teams</h4>
            <p>Export to Notion, Jira, or PDF. Share, collaborate, and iterate.</p>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="bg-[#627D98] text-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Join the Waitlist</h2>
        <p className="text-lg mb-6">Be the first to try ArchitectGPT and shape the future of intelligent system design.</p>
        <form className="max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email"
            className="w-full p-3 rounded-md text-[#102A43] mb-4"
            aria-label="Email address for waitlist subscription"
          />
          <button className="bg-[#3AB0FF] w-full py-3 rounded-xl font-semibold hover:bg-[#329fdc] transition">
            Join Now
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-[#102A43] text-slate-400 text-center text-sm py-6">
        © 2025 ArchitectGPT. All rights reserved.
      </footer>
    </main>
  );
}
