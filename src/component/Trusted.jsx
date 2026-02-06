import Container from "../component/Container";
import img14 from "../assets/image 14.png";
import img15 from "../assets/image 15.png";
import img16 from "../assets/image 16.png";
import img17 from "../assets/image 17.png";
import img18 from "../assets/image 18.png";
import img19 from "../assets/image 19.png";

const images = [img14, img15, img16, img17, img18, img19];
const Trusted = () => {
  return (
    <section className=" bg-white">
      <Container className="text-center">
        <button
          className="bg-[#EFFEFF]  font-bold text-2xl uppercase py-2 px-6 rounded-full"
        >
          <span  className="text-[#0CBBC7] font-bold text-2xl uppercase"
         >our customers</span>
        </button>
        <p className="text-gray-900 text-3xl">
          Trusted by <span className="font-bold">100,000+</span> customers in
          90+ countries
        </p>

        <div className="flex flex-wrap justify-center gap-10 mt-10 text-gray-400 font-semibold">
          {images.map((img, i) => (
            <img key={i} src={img} className="h-8 object-contain" />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Trusted;
