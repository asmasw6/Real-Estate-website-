import React from "react";
import { assets } from "../assets/assets/assets";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden"
      id="About"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-amber-900">
        About{" "}
        <span className="underline underline-offset-4 decoration-1 under font-light text-amber-900">
          Our Brand
        </span>
      </h1>
      <p
        className="text-amber-600 max-w-80 text-center mb-8 "
        style={{ wordSpacing: "2px" }}
      >
        Passionate About Properties, Dedicated to Your Vision
      </p>
      
      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-20">
        <img
          src={assets.brand_img}
          alt=""
          className="w-full sm:w-1/2 max-w-lg"
        />

        <div className="flex flex-col items-center md:items-start mt-10 text-amber-700">
          <div className="grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28">
            <div>
              <p className="text-4xl font-medium text-amber-900">10+</p>
              <p>Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-medium text-amber-900">12+</p>
              <p>Projects Completed</p>
            </div>
            <div>
              <p className="text-4xl font-medium text-amber-900">20+</p>
              <p>Mn. Sq. Ft. Delivered</p>
            </div>
            <div>
              <p className="text-4xl font-medium text-amber-900">25+</p>
              <p>Ongoing Projects</p>
            </div>
          </div>
          <p className="my-10 max-w-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam veniam
            asperiores maiores, molestias quis dicta minus incidunt sint id at
            exercitationem ex mollitia necessitatibus voluptatum? Ab
            reprehenderit quo vel a!
          </p>
          <button className="bg-amber-600 text-white  rounded py-2 px-8">
            Learn more
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
