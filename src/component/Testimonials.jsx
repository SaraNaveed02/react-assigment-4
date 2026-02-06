import Container from "./Container";
import Button from "./button";
import testimonialImg from "../assets/img5.png";
import paypalLogo from "../assets/paypal.png";

const Testimonials = () => {
  return (
    <section className="py-28 bg-gray-50 overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="max-w-md">
            <span className="text-teal-600 bg-teal-100 px-3 py-1 rounded-full text-sm font-semibold">
              TESTIMONIALS
            </span>

            <h2 className="mt-6 text-4xl font-bold text-gray-900 leading-tight">
              See how customers <br />
              <span className="font-extrabold">drive impact</span>
            </h2>

            <Button className="mt-8">See case studies</Button>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative">
            {/* IMAGE */}
            <div className="relative w-full max-w-md">
              <img
                src={testimonialImg}
                alt="customer"
                className="rounded-2xl shadow-xl right-8"
              />

              {/* PLAY BUTTON */}
              <div
                className="
                absolute inset-0
                flex items-center justify-center
              "
              >
                <div
                  className="
                  w-16 h-16 bg-teal-500
                  rounded-full
                  flex items-center justify-center
                  cursor-pointer
                  hover:scale-110
                  transition
                  
                "
                >
                  <span className="text-white text-2xl ml-1">▶</span>
                </div>
              </div>
            </div>

            {/* TESTIMONIAL CARD */}
            <div
              className="
              bg-cyan-50
              p-8
              rounded-2xl
              shadow-lg
     lg:absolute
lg:right-38
lg:translate-x-1/2
              lg:bottom-0
              max-w-xs
              mt-6
              lg:mt-0
            "
            >
              <img src={paypalLogo} alt="paypal" className="h-6 mb-4" />

              <p className="text-gray-700 leading-relaxed">
                "I used to have a bunch of different tools I had to pay for,
                with Circle you get everything in one bundle."
              </p>

              <div className="mt-6">
                <p className="font-bold text-gray-900">Michel Dedrick</p>
                <p className="text-gray-600 text-sm">
                  Senior Conversion Optimizer
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
