import Container from "../component/Container"
import Button from "../component/button";

const images = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  "https://images.unsplash.com/photo-1552664730-d307ca884978",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
];

const Hero = () => {
  return (
    <section className="bg-linear-to-b from-teal-50 to-white pt-20 pb-32 overflow-hidden">
      <Container className="text-center">

        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
          A powerful online engagement tool <br />
          that’s intuitive and simple to use.
        </h1>

        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          With standalone click reports and unmatched support,
          see how Circle will make a difference in your business.
        </p>

        <Button className="mt-8">
          Get started free →
        </Button>

        {/* Circles */}
        <div className="relative flex justify-center mt-20">
          {images.map((img, i) => (
            <img
              key={i}
              src={`${img}?auto=format&fit=crop&w=300&q=80`}
              className={`
                w-44 h-44 object-cover rounded-full
                border-8 border-white shadow-lg
                ${i !== 0 ? "-ml-12" : ""}
              `}
            />
          ))}
        </div>

      </Container>
    </section>
  );
};

export default Hero;
