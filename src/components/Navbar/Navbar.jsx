import { motion } from "framer-motion";
import { useState } from "react";

function Navbar() {

  const [open, setOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact"
  ];


  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full z-50 px-6 pt-5"
    >

      <div className="max-w-7xl mx-auto">

        <div className="
          flex items-center justify-between
          px-6 py-4
          rounded-2xl
          bg-slate-900/70
          backdrop-blur-xl
          border border-white/10
          shadow-xl
        ">


          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-bold"
          >
            Abhishek
            <span className="text-blue-500">
              .
            </span>
          </a>



          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">

            {
              links.map((link)=>(
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="
                  text-gray-300
                  hover:text-white
                  transition
                  relative
                  group
                  "
                >

                  {link}

                  <span className="
                    absolute
                    left-0
                    -bottom-2
                    w-0
                    h-[2px]
                    bg-blue-500
                    group-hover:w-full
                    transition-all
                  "></span>

                </a>
              ))
            }

          </div>



          {/* Resume Button */}

          <button
            className="
            hidden md:block
            px-6 py-2.5
            rounded-full
            bg-gradient-to-r
            from-blue-600
            to-purple-600
            hover:scale-105
            transition
            font-medium
            "
          >
            Resume
          </button>




          {/* Mobile Button */}

          <button
            onClick={()=>setOpen(!open)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>


        </div>



        {/* Mobile Menu */}

        {
          open && (

            <motion.div
              initial={{opacity:0, y:-20}}
              animate={{opacity:1, y:0}}
              className="
              md:hidden
              mt-3
              rounded-2xl
              bg-slate-900/90
              backdrop-blur-xl
              border border-white/10
              p-6
              "
            >

              {
                links.map((link)=>(

                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="
                    block
                    py-3
                    text-gray-300
                    hover:text-white
                    "
                  >
                    {link}
                  </a>

                ))
              }


            </motion.div>

          )
        }


      </div>


    </motion.nav>
  );
}

export default Navbar;