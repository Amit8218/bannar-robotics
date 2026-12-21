export default function ServicesPage({ data }) {
  const { services } = data;

  return (
    <div>
      <section className="relative flex min-h-[42vh] items-center justify-center overflow-hidden bg-[#09090b] text-white">
        <img
          src="/images/services-bg.jpg"
          alt="Customized Robotics Solutions"
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Customized Robotics &amp; AI Solutions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300">
            Home Automation, Agentic AI Chatbots, IoT, Training and Workshops, Web/App Development,
            and 3D Printing Services.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:border-black hover:shadow-md"
              >
                <div className="overflow-hidden bg-zinc-100">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#111111]">{srv.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {srv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
