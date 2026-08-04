import { motion } from "framer-motion";


function Contact() {


  const contact = [
    {
      title: "Email",
      value: "pachauriabhishek556@gmail.com",
      link: "mailto:pachauriabhishek556@gmail.com"
    },

    {
      title: "GitHub",
      value: "github.com/abhi200000",
      link: "https://github.com/abhi200000"
    },

    {
      title: "Location",
      value: "India",
      link: "#"
    }
  ];



  return (

    <section
      id="contact"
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
          mb-14
          "

        >


          <p className="
            text-blue-400
          ">
            Contact
          </p>


          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            mt-3
          ">
            Let's Work Together
          </h2>


        </motion.div>





        <div className="
          grid
          md:grid-cols-3
          gap-6
        ">



          {
            contact.map((item,index)=>(


              <motion.a

                href={item.link}

                target="_blank"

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
                p-7
                backdrop-blur-xl
                "

              >



                <h3 className="
                  text-xl
                  font-bold
                ">
                  {item.title}
                </h3>



                <p className="
                  text-gray-400
                  mt-3
                  break-all
                ">
                  {item.value}
                </p>



              </motion.a>


            ))
          }



        </div>




      </div>


    </section>

  );

}


export default Contact;