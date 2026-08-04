import { motion } from "framer-motion";
import profile from "../../assets/profile.png";


function Hero() {

  return (

    <section
      id="home"
      className="
      min-h-screen
      flex
      items-center
      px-6
      pt-28
      relative
      overflow-hidden
      "
    >


      {/* Background Glow */}

      <div className="
        absolute
        top-20
        left-20
        w-96
        h-96
        bg-blue-500/20
        blur-[120px]
        rounded-full
      "/>


      <div className="
        max-w-7xl
        mx-auto
        grid
        md:grid-cols-2
        gap-16
        items-center
      ">


        {/* IMAGE */}


        <motion.div

          initial={{
            opacity:0,
            scale:0.8
          }}

          animate={{
            opacity:1,
            scale:1
          }}

          transition={{
            duration:0.8
          }}

          className="
          flex
          justify-center
          "

        >


          <div className="relative">


            <div className="
              absolute
              inset-0
              bg-gradient-to-r
              from-blue-500
              to-purple-600
              blur-3xl
              opacity-40
              rounded-full
            "/>



            <div className="
              relative
              w-72
              h-72
              md:w-[380px]
              md:h-[380px]
              rounded-full
              p-1
              bg-gradient-to-br
              from-blue-400
              via-purple-500
              to-pink-500
            ">


              <img
                src={profile}
                alt="Abhishek Pachauri"
                className="
                w-full
                h-full
                object-cover
                rounded-full
                "
              />


            </div>


          </div>


        </motion.div>





        {/* CONTENT */}



        <motion.div

          initial={{
            opacity:0,
            x:50
          }}

          animate={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:0.8
          }}

        >


          <p className="
            text-blue-400
            text-lg
          ">
            Hello, I'm
          </p>



          <h1 className="
            text-5xl
            md:text-7xl
            font-bold
            mt-3
            leading-tight
          ">

            Abhishek

            <br/>

            <span className="
              bg-gradient-to-r
              from-blue-400
              via-purple-400
              to-pink-400
              bg-clip-text
              text-transparent
            ">
              Pachauri
            </span>


          </h1>



          <h2 className="
            text-3xl
            text-gray-300
            font-semibold
            mt-5
          ">
            Frontend Developer
          </h2>



          <p className="
            text-gray-400
            text-lg
            mt-6
            leading-relaxed
            max-w-xl
          ">

            I create modern, responsive and user-friendly
            web applications using React, JavaScript and
            Tailwind CSS with focus on clean UI and great
            user experience.

          </p>




          {/* Skills */}

          <div className="
            flex
            flex-wrap
            gap-3
            mt-8
          ">


            {
              [
                "React",
                "JavaScript",
                "Tailwind CSS",
                "Git"
              ].map((item)=>(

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
                  "
                >

                  {item}

                </span>


              ))
            }


          </div>




          {/* Buttons */}


          <div className="
            flex
            gap-5
            mt-10
          ">


            <button className="
              px-8
              py-3
              rounded-full
              bg-blue-600
              hover:bg-blue-700
              transition
            ">
              View Projects
            </button>



            <button className="
              px-8
              py-3
              rounded-full
              border
              border-white/20
              hover:bg-white/10
              transition
            ">
              Resume
            </button>


          </div>



        </motion.div>


      </div>


    </section>

  );
}


export default Hero;