export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-50">

      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 h-[600px] w-[600px] rounded-full bg-emerald-300/20 blur-3xl"></div>

        <div className="absolute top-[300px] right-0 h-[500px] w-[500px] rounded-full bg-teal-300/20 blur-3xl"></div>

        <div className="absolute bottom-0 left-1/3 h-[600px] w-[600px] rounded-full bg-cyan-300/10 blur-3xl"></div>
      </div>

      <div
        className="absolute inset-0 -z-20 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg,#0f172a 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Virtual Networks"
              className="h-10 w-auto"
            />

            <span className="font-bold text-xl">
              Virtual Networks
            </span>
          </div>

          <nav className="hidden md:flex gap-8 text-slate-600">
            <a href="#services">Services</a>
            <a href="#consultancy">Consultancy</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>

        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">

          <div>

            <div className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-emerald-700 font-medium mb-6">
              Certified Omada Network Solutions Trainer
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 max-w-4xl leading-tight">
              Expert Omada Network Support & Consultancy
              for UK Businesses and MSPs
            </h1>

            <p className="text-lg text-slate-600 mt-6 max-w-2xl">
              Professional TP-Link Omada support, troubleshooting,
              deployment, Wi-Fi optimisation, VLAN architecture,
              VPN configuration and pre-sales consultancy delivered
              remotely across the UK.
            </p>

            <div className="flex gap-4 flex-wrap mt-8">

              <a
                href="mailto:clive1644@hotmail.com"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl"
              >
                Book Support
              </a>

              <a
                href="mailto:clive1644@hotmail.com?subject=Consultancy"
                className="bg-white border border-slate-200 px-8 py-4 rounded-2xl"
              >
                Request Consultancy
              </a>

            </div>

          </div>

          <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-10">

  <h3 className="text-2xl font-bold text-center mb-8">
    Network Architecture & Support
  </h3>

  <div className="flex justify-center">

    <div className="relative">

      {/* Cloud */}
      <div className="mx-auto w-40 bg-emerald-100 text-emerald-700 rounded-2xl py-3 text-center font-medium shadow">
        ☁ Cloud Controller
      </div>

      {/* Line */}
      <div className="h-12 w-[2px] bg-slate-300 mx-auto"></div>

      {/* Engineer */}
      <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-3xl p-8 shadow-lg border border-cyan-100">

        <div className="text-center text-6xl mb-4">
          👨‍💻
        </div>

        <h4 className="font-semibold text-center text-lg">
          Certified Omada Trainer
        </h4>

        <p className="text-center text-slate-600 text-sm mt-2">
          Remote troubleshooting, deployment,
          consultancy and network optimisation.
        </p>

      </div>

      {/* Line */}
      <div className="h-12 w-[2px] bg-slate-300 mx-auto"></div>

      {/* Devices */}
      <div className="grid grid-cols-3 gap-3">

        <div className="bg-sky-50 rounded-xl p-3 text-center">
          🔒 VPN
        </div>

        <div className="bg-sky-50 rounded-xl p-3 text-center">
          🌐 Switch
        </div>

        <div className="bg-sky-50 rounded-xl p-3 text-center">
          📶 Wi-Fi
        </div>

      </div>

    </div>

  </div>

  <div className="grid grid-cols-3 gap-3 mt-8">

    <div className="bg-emerald-50 rounded-xl p-4 text-center">
      <div className="font-bold text-2xl">10+</div>
      <div className="text-sm text-slate-600">
        Deployments
      </div>
    </div>

    <div className="bg-cyan-50 rounded-xl p-4 text-center">
      <div className="font-bold text-2xl">UK</div>
      <div className="text-sm text-slate-600">
        Coverage
      </div>
    </div>

    <div className="bg-teal-50 rounded-xl p-4 text-center">
      <div className="font-bold text-2xl">100%</div>
      <div className="text-sm text-slate-600">
        Remote
      </div>
    </div>

  </div>

</div>
        </div>

        <div className="mt-10 grid md:grid-cols-4 gap-4">

          {[
            "Certified Trainer",
            "Network Architecture",
            "Remote Support",
            "Project Consultancy",
          ].map((item) => (
            <div
              key={item}
              className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-6"
            >
              ✓ {item}
            </div>
          ))}

        </div>

      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 mb-6">

        <div className="grid md:grid-cols-4 gap-6">

          {[
            "10+ Deployments",
            "100% Remote",
            "UK Coverage",
            "Trainer Certified",
          ].map((item) => (
            <div
              key={item}
              className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-8 text-center"
            >
              {item}
            </div>
          ))}

        </div>

      </section>

      {/* Who We Work With */}
      <section className="max-w-7xl mx-auto px-6 mb-14">

        <h2 className="text-4xl font-bold mb-8">
          Who We Work With
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            "Managed Service Providers",
            "Small & Medium Businesses",
            "Retail & Hospitality",
            "Education",
            "Warehousing & Logistics",
            "Multi-Site Organisations",
          ].map((item) => (
            <div
              key={item}
              className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-8"
            >
              {item}
            </div>
          ))}

        </div>

      </section>

      {/* Consultancy */}
      <section
        id="consultancy"
        className="max-w-7xl mx-auto px-6 mb-14"
      >

        <div className="bg-gradient-to-r from-emerald-100 to-cyan-100 rounded-3xl p-10">

          <h2 className="text-4xl font-bold mb-6">
            Pre-Sales & Project Consultancy
          </h2>

          <p className="mb-6 text-lg">
            We work directly with businesses, MSPs and IT teams to
            design the right Omada solution before deployment.
            We can join customer meetings, gather requirements,
            recommend hardware and help create the best technical solution.
          </p>

          <div className="grid md:grid-cols-2 gap-4">

            <div>✓ Join customer discovery calls</div>
            <div>✓ Understand technical requirements</div>
            <div>✓ Recommend the best Omada solution</div>
            <div>✓ Design VLAN architecture</div>
            <div>✓ VPN planning</div>
            <div>✓ Hardware selection</div>
            <div>✓ Project scoping</div>
            <div>✓ Deployment planning</div>

          </div>

        </div>

      </section>

      {/* Architecture */}
      <section className="max-w-7xl mx-auto px-6 mb-14">

        <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-10">

          <h2 className="text-4xl font-bold mb-6">
            Network Design & Architecture
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div>✓ VLAN planning</div>
            <div>✓ Guest Wi-Fi design</div>
            <div>✓ VPN architecture</div>
            <div>✓ Multi-site deployments</div>
            <div>✓ Security segmentation</div>
            <div>✓ Hardware selection</div>
            <div>✓ Scalability planning</div>
            <div>✓ Documentation and handover</div>
          </div>

        </div>

      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="max-w-7xl mx-auto px-6 mb-14"
      >

        <h2 className="text-4xl font-bold mb-8 text-center">
          Simple Pricing
        </h2>

        <div className="grid md:grid-cols-5 gap-6">

          {[
            ["Network Health Check", "£75"],
            ["Troubleshooting Session", "£60/hr"],
            ["Full Deployment", "From £150"],
            ["Pre-Sales Consultancy", "From £95"],
            ["Monthly Support", "From £40/site"],
          ].map(([name, price]) => (
            <div
              key={name}
              className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-6"
            >
              <h3 className="font-semibold">{name}</h3>
              <p className="text-3xl font-bold text-emerald-600 mt-3">
                {price}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* Services */}
      <section
        id="services"
        className="max-w-7xl mx-auto px-6 mb-14"
      >

        <h2 className="text-4xl font-bold mb-8">
          Common Problems We Solve
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-8">
            📶 Slow Wi-Fi
          </div>

          <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-8">
            🌐 Device Disconnects
          </div>

          <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-8">
            🔒 VPN Issues
          </div>

        </div>

      </section>

      {/* Testimonial */}
      <section className="max-w-7xl mx-auto px-6 mb-14">

        <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-10">

          <blockquote className="text-xl italic">
            "Resolved our Omada VLAN issues within a single session and
            improved Wi-Fi coverage across multiple sites."
          </blockquote>

          <p className="mt-4 font-semibold">
            IT Manager, London
          </p>

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-6 pb-20"
      >

        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-[32px] p-12 text-center shadow-xl">

          <h2 className="text-4xl font-bold mb-4">
            Ready To Improve Your Omada Network?
          </h2>

          <p className="mb-8">
            Book a support session, request a network review,
            or discuss an upcoming deployment.
          </p>

          <a
            href="mailto:clive1644@hotmail.com"
            className="bg-white text-emerald-700 px-8 py-4 rounded-2xl inline-block font-semibold"
          >
            Contact Us
          </a>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="font-semibold">
            Virtual Networks
          </p>

          <p className="mt-2">
            Certified Omada Network Solutions Trainer
          </p>

          <p className="mt-2">
            clive1644@hotmail.com
          </p>

        </div>

      </footer>

    </main>
  );
}