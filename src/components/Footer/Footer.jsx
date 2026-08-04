function Footer() {


  return (

    <footer
      className="
      border-t
      border-white/10
      py-8
      px-6
      "
    >


      <div className="
        max-w-7xl
        mx-auto
        flex
        flex-col
        md:flex-row
        justify-between
        items-center
        gap-4
      ">


        <div>

          <h3 className="
            text-xl
            font-bold
          ">
            Abhishek Pachauri
          </h3>


          <p className="
            text-gray-400
            text-sm
            mt-1
          ">
            Frontend Developer
          </p>

        </div>



        <p className="
          text-gray-500
          text-sm
        ">
          © 2026 Abhishek Pachauri. All rights reserved.
        </p>



      </div>


    </footer>

  );

}


export default Footer;