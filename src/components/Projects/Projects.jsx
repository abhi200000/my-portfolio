import { motion } from "framer-motion";

import meditrack from "../../assets/meditrack.png";
import connecthub from "../../assets/connecthub.png";
import portfolio from "../../assets/portfolio.png";


function Projects() {


  const projects = [
    {
      title: "Meditrack",
      image: meditrack,
      description:
        "A medical tracking platform to manage patient information, health records and appointment details.",
      tech: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB"
      ],
      github: "#",
      demo: "#"
    },


    {
      title: "ConnectHub",
      image: connecthub,
      description:
        "A modern platform designed for connecting users with a clean interface and smooth user experience.",
      tech: [
        "React",
        "JavaScript",
        "Tailwind CSS"
      ],
      github: "#",
      demo: "#"
    },

    {
  title: "Portfolio Website",
  image: portfolio,
  description:
    "A modern developer portfolio built with React, Tailwind CSS and Framer Motion with premium UI and smooth animations.",
  tech: [
    "React",
    "Tailwind CSS",
    "Framer Motion"
  ],
  github: "#",
  demo: "#"
}

  ];



  return (

    <section
      id="projects"
      className="
      py-24
      px-6
      "
    >


      <div className="
        max-w-7xl
        mx-auto
      ">



        {/* Heading */}

        <div className="
          text-center
          mb-16
        ">


          <p className="text-blue-400">
            Projects
          </p>


          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            mt-3
          ">
            Featured Work
          </h2>


        </div>




        {/* Project Cards */}


        <div className="
          grid
          md:grid-cols-3
          gap-10
        ">


          {
            projects.map((project,index)=>(


              <motion.div

                key={project.title}


                initial={{
                  opacity:0,
                  y:40
                }}


                whileInView={{
                  opacity:1,
                  y:0
                }}


                viewport={{
                  once:true
                }}


                transition={{
                  delay:index * 0.15
                }}


                whileHover={{
                  y:-10
                }}


                className="
                overflow-hidden
                rounded-3xl
                bg-white/5
                border
                border-white/10
                backdrop-blur-xl
                "

              >



                <img
  src={project.image}
  alt={project.title}
  className="
  w-full
  h-64
  object-contain
  bg-black
  "
/>



                <div className="p-7">


                  <h3 className="
                    text-3xl
                    font-bold
                  ">
                    {project.title}
                  </h3>



                  <p className="
                    text-gray-400
                    mt-4
                    leading-relaxed
                  ">
                    {project.description}
                  </p>




                  <div className="
                    flex
                    flex-wrap
                    gap-2
                    mt-6
                  ">


                    {
                      project.tech.map((item)=>(

                        <span
                          key={item}
                          className="
                          px-3
                          py-1
                          rounded-full
                          bg-white/10
                          text-sm
                          "
                        >
                          {item}
                        </span>

                      ))
                    }


                  </div>




                  <div className="
                    flex
                    gap-4
                    mt-7
                  ">


                    <a
                      href={project.github}
                      className="
                      px-5
                      py-2
                      rounded-full
                      border
                      border-white/20
                      hover:bg-white/10
                      transition
                      "
                    >
                      GitHub
                    </a>



                    <a
                      href={project.demo}
                      className="
                      px-5
                      py-2
                      rounded-full
                      bg-blue-600
                      hover:bg-blue-700
                      transition
                      "
                    >
                      Live Demo
                    </a>


                  </div>



                </div>


              </motion.div>


            ))
          }



        </div>



      </div>


    </section>

  );
}


export default Projects;