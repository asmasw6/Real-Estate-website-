import React from "react";
import { assets } from "../assets/assets/assets";

const Footer = () => {
  return (
    <div
      className="pt-10 px-4 md:px-20 lg:px-32 bg-amber-600 w-full overflow-hidden"
      id="Footer"
    >
      {" "}
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        
        <div className="w-full md:w-1/3 mb-8 md:mb-0 ">
          <img src={assets.logo} alt="" />
          <p className="mt-4 text-amber-950">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque
            veritatis quas doloribus officia, autem ducimus? Labore veniam nulla
            fugiat dolorem maxime facilis dolor, eaque amet officiis cumque eos
            nemo similique?{" "}
          </p>
        </div>

        <div className="w-full md:w-1/5 mb-8 md:mb-0">
          <h3 className="text-white text-lg font-bold mb-4">Company</h3>
            <ul className="flex flex-col gap-2 text-amber-950">
              <a href="#Header" className="hover:text-white">
                Home
              </a>
              <a href="#About" className="hover:text-white">
                About us
              </a>
              <a href="#Projects" className="hover:text-white">
                Projects
              </a>
              <a href="#Testimonails" className="hover:text-white">
                Testimonails
              </a>
              <a href="#Contact" className="hover:text-white">
                Contact us
              </a>
            </ul>
        </div>

        <div className="w-full md:w-1/3">
          <h3 className="text-white text-lg font-bold mb-4">
            Subscribe to our Newsletter
          </h3>
          <p className="text-amber-950 mb-4 max-w-80">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 rounded bg-white border-amber-800 focus:outline-none w-full md:w-auto"
            />
            <button className=" py-2 px-4 rounded  bg-white text-amber-950">Subscribe</button>
          </div>
        </div>

      </div>


      <div className="border-t border-white py-4 mt-10 text-center text-amber-950">
        Copyright 2025 Asma Dev. All Right Reserved.
      </div>
    </div>
  );
};

export default Footer;
