import { motion } from "framer-motion";


function About() {

  const stats = [
    {
      number: "3+",
      title: "Projects Built"
    },
    {
      number: "2024",
      title: "B.Tech Graduate"
    },
    {
      number: "10+",
      title: "Technologies"
    },
    {
      number: "∞",
      title: "Learning Mindset"
    }
  ];


  return (

    <section
      id="about"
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

          transition={{
            duration:0.7
          }}

          className="text-center mb-16"

        >

          <p className="text-blue-400">
            About Me
          </p>


          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            mt-3
          ">
            Building Digital Experiences
          </h2>


        </motion.div>




        <div className="
          grid
          md:grid-cols-2
          gap-10
          items-center
        ">



          {/* Text Card */}


          <motion.div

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
              text-3xl
              font-bold
              mb-5
            ">
              Frontend Developer
            </h3>


            <p className="
              text-gray-400
              leading-relaxed
            ">

              I am Abhishek Pachauri, a frontend developer
              passionate about creating modern and
              responsive web applications.

              <br/><br/>

              I enjoy transforming ideas into clean,
              interactive user interfaces using React,
              JavaScript and Tailwind CSS.

              <br/><br/>

              My goal is to build products that are
              simple, fast and enjoyable to use.

            </p>


          </motion.div>





          {/* Stats */}


          <div className="
            grid
            grid-cols-2
            gap-5
          ">


            {
              stats.map((item,index)=>(

                <motion.div

                  key={item.title}

                  initial={{
                    opacity:0,
                    y:30
                  }}

                  whileInView={{
                    opacity:1,
                    y:0
                  }}

                  viewport={{
                    once:true
                  }}

                  transition={{
                    delay:index*0.1
                  }}

                  className="
                  bg-white/5
                  border
                  border-white/10
                  rounded-3xl
                  p-6
                  text-center
                  hover:-translate-y-2
                  transition
                  "

                >


                  <h3 className="
                    text-4xl
                    font-bold
                    text-blue-400
                  ">
                    {item.number}
                  </h3>


                  <p className="
                    text-gray-400
                    mt-2
                  ">
                    {item.title}
                  </p>


                </motion.div>


              ))
            }


          </div>



        </div>


      </div>


    </section>

  );
}


export default About;