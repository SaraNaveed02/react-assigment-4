import award1 from "../assets/img7.png";
import award2 from "../assets/img8.png";
import award3 from "../assets/img9.png";
import award4 from "../assets/img10.png";
import award5 from "../assets/img11.png";
import award6 from "../assets/img12.png";
import Container from "./Container";


const awards = [
  {
    img: award1,
    title: "Market leader across 18 categories",
    bg: "bg-rose-50",
  },
  {
    img: award2,
    title: "Most loved SaaS tool in 2021",
    bg: "bg-purple-50",
  },
  {
    img: award3,
    title: "Category leader in 2022",
    bg: "bg-cyan-50",
  },
  {
    img: award4,
    title: "Most recommended tool in 2021",
    bg: "bg-indigo-50",
  },
  {
    img: award5,
    title: "Champion in survey tool 2022",
    bg: "bg-amber-50",
  },
  {
    img: award6,
    title: "Top performer spring 2021",
    bg: "bg-orange-50",
  },
];


const AwardsSection = () => {
  return (
    <section className="py-24 bg-gray-50">
      <Container>

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-teal-600 bg-teal-100 px-3 py-1 rounded-full text-sm font-semibold">
            AWARDS
          </span>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
            An award winning platform, loved by customers.
          </h2>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((award, i) => (
            <div
              key={i}
              className={`
                ${award.bg}
                p-10 rounded-2xl
                flex flex-col items-center text-center
                transition duration-300
                hover:scale-105 hover:shadow-lg
              `}
            >
              <img
                src={award.img}
                alt="award"
                className="h-20 object-contain"
              />

              <p className="mt-6 font-semibold text-gray-800">
                {award.title}
              </p>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default AwardsSection;
