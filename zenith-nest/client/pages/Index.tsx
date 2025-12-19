import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="flex-1">
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden py-24">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-80">
          <iframe
            title="3D Globe"
            className="h-full w-full scale-[1.6]"
            src="https://my.spline.design/3dglobe-yMcr4Nh8I9Ip7PZEB9mbmVo8/"
          />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-primary sm:text-6xl">
            DISCOVER THE OCEAN
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Powered by AI · Backed by Argo Data · Built for Ocean Explorers
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base text-foreground/80">
            Floatchat is an AI-powered conversational interface that helps researchers, oceanographers, and enthusiasts explore and visualize Argo ocean data with natural language queries.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              to="/chat"
              className="relative inline-flex items-center justify-center rounded-full bg-gradient-to-r from-ocean to-sky px-8 py-3 text-base font-semibold text-background shadow transition hover:scale-105"
            >
              Dive In
            </Link>
            <a
              href="#facts"
              className="rounded-full border border-primary/60 px-8 py-3 text-base font-semibold text-primary transition hover:bg-primary/10"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Facts */}
      <section id="facts" className="py-20">
        <div className="container">
          <h2 className="text-center text-3xl font-bold text-primary">Fascinating Ocean Facts</h2>
          <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
            <div className="h-[520px] overflow-hidden rounded-xl border">
              <iframe
                title="3D Robot"
                className="h-full w-full"
                src="https://my.spline.design/nexbotrobotcharacterconcept-xlizdSpptrIhptNMinC1hv91/"
              />
            </div>
            <div className="grid gap-6">
              <div className="rounded-xl bg-gradient-to-br from-[#112240] to-[#233554] p-6">
                <h3 className="text-lg font-semibold text-primary">Vast and Unexplored</h3>
                <p className="mt-2 text-foreground/80">Over 80% of our ocean remains unmapped and unseen — we know more about Mars than the deep sea.</p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-[#112240] to-[#233554] p-6">
                <h3 className="text-lg font-semibold text-primary">Climate Engine</h3>
                <p className="mt-2 text-foreground/80">The ocean absorbs ~30% of CO₂ emissions and regulates global temperatures and weather systems.</p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-[#112240] to-[#233554] p-6">
                <h3 className="text-lg font-semibold text-primary">Biodiversity Hotspot</h3>
                <p className="mt-2 text-foreground/80">Nearly 1 million known species live in the ocean — scientists believe millions more remain undiscovered.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="py-24">
        <div className="container">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-primary">Why Our AI is Best</h2>
              <ul className="mt-6 space-y-4 text-foreground/80">
                <li>
                  <strong className="text-foreground">Advanced Natural Language Processing:</strong> Our AI understands complex queries about ocean data and provides accurate, insightful responses.
                </li>
                <li>
                  <strong className="text-foreground">Real-time Data Integration:</strong> Connects directly to live Argo float data for the most current oceanographic information.
                </li>
                <li>
                  <strong className="text-foreground">Interactive Visualization:</strong> Transforms complex data into intuitive visual representations that are easy to understand.
                </li>
                <li>
                  <strong className="text-foreground">Researcher-Focused Design:</strong> Built specifically for oceanographers and marine scientists with their workflow in mind.
                </li>
                <li>
                  <strong className="text-foreground">Continuous Learning:</strong> Our system improves over time, learning from interactions to provide better insights.
                </li>
              </ul>
            </div>
            <div className="h-[520px] overflow-hidden rounded-xl border">
              <iframe
                title="3D AI Model"
                className="h-full w-full"
                src="https://my.spline.design/chips-xwEQ4PZZu2UTOY2rN5s6478A/"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-t py-20">
        <div className="container">
          <h2 className="text-center text-3xl font-bold text-primary">Meet Our Team</h2>
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {[
              { name: "Ansh Rastogi", emoji: "⚓", role: "Data Scientist" },
              { name: "Harleen kaur", emoji: "💧", role: "Backend" },
              { name: "Anshu Singh", emoji: "🧭", role: "Design & Frontend" },
              { name: "Sumit Hirave", emoji: "🏴", role: "Frontend" },
              { name: "Anant Singh", emoji: "🐟", role: "Chatbot dev" },
              { name: "Mimansha Mishra", emoji: "🚢", role: "Chatbot dev." },
            ].map((m) => (
              <div key={m.name} className="rounded-xl bg-gradient-to-b from-[#112240] to-[#233554] p-5 text-center transition hover:-translate-y-1">
                <div className="mx-auto mb-3 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-ocean to-sky text-background text-3xl">
                  <span>{m.emoji}</span>
                </div>
                <h3 className="text-sm font-semibold">{m.name}</h3>
                <p className="text-xs text-muted-foreground">{m.role}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/chat"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-ocean to-sky px-8 py-3 text-base font-semibold text-background shadow transition hover:scale-105"
            >
              Dive In Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
