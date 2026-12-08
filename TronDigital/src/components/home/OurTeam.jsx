import fayis from "../../assets/consultants/fayis.jpg";
import parvathy from "../../assets/consultants/paaru.jpg";
import shahma from "../../assets/consultants/shahma.jpg";
import shiju from "../../assets/consultants/shiju.jpg";

const teamMembers = [
  {
    name: "Parvathy",
    role: "Python Developer",
    description: "Builds scalable web and mobile apps with clean frontends and powerful backends.",
    image: parvathy,
  },
  {
    name: "Shahma",
    role: "Graphic Designer",
    description: "Creates visually striking designs that communicate brand identity clearly.",
    image: shahma,
  },
  {
    name: "Shiju Kg",
    role: "UI / UX Designer",
    description: "Designs intuitive, user-focused interfaces for smooth digital experiences.",
    image: shiju,
  },
  {
    name: "Fayis",
    role: "Digital Marketing Expert",
    description: "Drives growth through data-driven campaigns, content, and performance marketing.",
    image: fayis,
  },
];

export default function OurTeam() {
  return (
    <section className="w-full bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-wide text-purple-300">Our Team</p>

            <h2 className="text-4xl font-normal leading-tight tracking-tight sm:text-5xl">
              Our Digital Consultants
            </h2>
          </div>

          <p className="max-w-[550px] self-end text-sm leading-[1.6] text-white/65 md:ml-auto">
            Behind every strategy and solution is a team of experienced digital professionals. Our
            consultants combine technical expertise, creative thinking, and real-world execution to
            help businesses grow with confidence.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <article key={member.name} className="group min-w-0">
              <div className="overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="aspect-[1/1] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="pt-4">
                <h3 className="text-xl font-medium text-white">{member.name}</h3>

                <p className="mt-3 text-[12px] font-medium text-white">{member.role}</p>

                <p className="mt-3 text-[12px] leading-[1.6] text-white/70">{member.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
