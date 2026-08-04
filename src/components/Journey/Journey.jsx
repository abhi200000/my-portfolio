import { motion } from "framer-motion";


function Journey() {


  const journey = [
    {
      year: "2024",
      title: "B.Tech AI & Machine Learning",
      description:
        "Completed my B.Tech in Artificial Intelligence and Machine Learning and started my journey into software development."
    },

    {
      year: "2025",
      title: "Frontend Development",
      description:
        "Focused on building strong fundamentals in HTML, CSS, JavaScript and started creating responsive web interfaces."
    },

    {
      year: "2026",
      title: "React Developer Journey",
      description:
        "Building real-world projects using React, Tailwind CSS, Git and modern frontend development practices."
    }
  ];



  return (

    <section
      id="journey"
      className="
      py-24
      px-6
      "
    >


      <div className="
        max-w-5xl
        mx-auto
      ">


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


          <p className="
            text-blue-400
          ">
            My Journey
          </p>


          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            mt-3
          ">
            Learning & Growth
          </h2>


        </motion.div>





        <div className="
          relative
          border-l
          border-white/10
          ml-4
        ">



          {
            journey.map((item,index)=>(


              <motion.div

                key={item.year}


                initial={{
                  opacity:0,
                  x:-40
                }}


                whileInView={{
                  opacity:1,
                  x:0
                }}


                viewport={{
                  once:true
                }}


                transition={{
                  delay:index*0.2
                }}


                className="
                relative
                pl-10
                mb-12
                "


              >


                {/* Timeline Dot */}


                <div className="
                  absolute
                  -left-[9px]
                  top-8
                  w-4
                  h-4
                  rounded-full
                  bg-blue-500
                  shadow-lg
                  shadow-blue-500/50
                "/>





                <div className="
                  bg-white/5
                  border
                  border-white/10
                  rounded-3xl
                  p-7
                  backdrop-blur-xl
                  hover:-translate-y-2
                  transition
                ">



                  <span className="
                    text-blue-400
                    font-semibold
                  ">
                    {item.year}
                  </span>



                  <h3 className="
                    text-2xl
                    font-bold
                    mt-2
                  ">
                    {item.title}
                  </h3>



                  <p className="
                    text-gray-400
                    mt-4
                    leading-relaxed
                  ">
                    {item.description}
                  </p>



                </div>



              </motion.div>


            ))
          }



        </div>


      </div>


    </section>

  );

}


export default Journey;