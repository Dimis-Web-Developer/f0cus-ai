import james from "../../assets/navyson.png"
import marina from "../../assets/navymum.png"
import paul from "../../assets/navydad.png"


const characters = [
  {
    id: 1,
    name: "James",
    role: "The ambitious son",
    image: james,
  },
  {
    id: 2,
    name: "Marina",
    role: "The family matriarch",
    image: marina,
  },
  {
    id: 3,
    name: "Paul",
    role: "The traditional father",
    image: paul,
  },
];

const Showcase = () => {
  return (
    <section id="showcase" className="px-6 py-14">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">

          <p className="text-focus-cyan uppercase
            tracking-widest text-sm">
            Creative Showcase
          </p>

          <h2 className="text-4xl font-bold mt-4">
            Meet your next creation.
          </h2>

          <p className="text-slate-400 mt-4">
            Explore characters from The Williams Family.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2
  lg:grid-cols-3 gap-6 max-w-4xl mx-auto">

  {characters.map((character) => (
    <article
      key={character.id}
      className="w-full max-w-64 mx-auto
        bg-focus-card border border-focus-border
        rounded-2xl overflow-hidden"
    >

      <div className="p-4">
        <img
          src={character.image}
          alt={character.name}
          loading="lazy"
          className="w-full  object-cover mx-auto"
        />
      </div>

      <div className="p-4 text-center border-t
        border-focus-border">

        <h3 className="text-lg font-semibold">
          {character.name}
        </h3>

        <p className="text-slate-400 text-sm mt-2">
          {character.role}
        </p>

      </div>

    </article>
  ))}

</div>
      </div>

    </section>
  );
};

export default Showcase;