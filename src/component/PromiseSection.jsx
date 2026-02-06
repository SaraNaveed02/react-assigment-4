import React from "react";
import Container from "./Container";
import teamImage from "../assets/team.png"; // change to your image path
import Button from "./button";

const PromiseSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            {/* Small Label */}
            <span className="text-teal-600 bg-teal-100 px-3 py-1 rounded-full text-sm font-semibold">
              OUR PROMISE
            </span>

            {/* Heading */}
            <h2 className="mt-6 text-4xl font-bold text-gray-900 leading-tight">
              Tool <span className="font-extrabold">built for people.</span>
            </h2>

            {/* Paragraph */}
            <p className="mt-6 text-gray-600 leading-relaxed">
              Whether you want to edit your Google Docs, resolve Jira issues,
              or collaborate over Zoom.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Circle has 100+ integrations with tools you already use and love.
            </p>

            {/* Button */}
            <Button className="mt-8">
              Get started free
            </Button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src={teamImage}
              alt="Team working"
              className="rounded-2xl shadow-lg w-9/12 object-cover"
            />
          </div>

        </div>
      </Container>
    </section>
  );
};

export default PromiseSection;
