import { motion } from "framer-motion";


function Skills() {


  const skills = [
    {
      category: "Frontend",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS"
      ]
    },

    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "MongoDB"
      ]
    },

    {
      category: "Tools",
      items: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman"
      ]
    }
  ];



  return (

    <section
      id="skills"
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

        <motion.div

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

          className="
          text-center
          mb-16
          "

        >

          <p className="text-blue-400">
            Skills
          </p>


          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            mt-3
          ">
            Technologies I Use
          </h2>


        </motion.div>





        {/* Cards */}


        <div className="
          grid
          md:grid-cols-3
          gap-8
        ">


          {
            skills.map((skill,index)=>(


              <motion.div

                key={skill.category}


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
                  delay:index*0.15
                }}


                whileHover={{
                  y:-8
                }}


                className="
                bg-white/5
                border
                border-white/10
                rounded-3xl
                p-8
                backdrop-blur-lg
                "

              >



                <h3 className="
                  text-2xl
                  font-bold
                  mb-6
                ">
                  {skill.category}
                </h3>



                <div className="
                  flex
                  flex-wrap
                  gap-3
                ">


                  {
                    skill.items.map((item)=>(

                      <span

                        key={item}

                        className="
                        px-4
                        py-2
                        rounded-full
                        bg-white/5
                        border
                        border-white/10
                        text-gray-300
                        hover:text-white
                        transition
                        "

                      >

                        {item}

                      </span>

                    ))
                  }


                </div>



              </motion.div>


            ))
          }


        </div>



      </div>


    </section>

  );
}


export default Skills;