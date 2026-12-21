export default function TeamPage({ data }) {
  const { team } = data;

  return (
    <div>
      <section className="bg-[#09090b] py-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-4xl font-semibold md:text-5xl">Our Core Team</h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white"
              >
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="aspect-[4/3] w-full object-cover object-top grayscale-[25%]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#09090b] text-4xl font-bold text-white">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                )}

                <div className="flex-1 p-6">
                  <h4 className="text-lg font-semibold text-[#111111]">{member.name}</h4>
                  <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    {member.role}
                  </p>
                  <p className="mt-2 text-xs font-medium text-zinc-700">{member.credentials}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h3 className="text-3xl font-semibold text-[#111111] md:text-4xl">
            Innovating Robotics and AI Solutions
          </h3>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            At Bannar Robotics, we specialize in cutting-edge robotics and AI technology, providing
            comprehensive IT support to empower businesses and enhance operational efficiency.
          </p>
        </div>
      </section>
    </div>
  );
}
