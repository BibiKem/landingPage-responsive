import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { Info } from "../cards/info";



export const AboutUs =()  => {
      return (
       <section id="about-us"> 
       {" "}
      <Container className="flex flex-col md:flex-row gap-10 lg:gap-12 items-center">
             <div className="w-full md:w-5/12 lg:w-1/2">
                <div className="w-full h-80 sm:h-96 relative">
                    <img
                       src="https://images.pexels.com/photos/8728381/pexels-photo-8728381.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                       className="w-full h-full object-cover rounded-3xl shadow-lg relative z-10"
                       alt="Our Mission"
                       />
                </div>
             </div>

             <div className="w-full md:w-7/12 lg:w-1/2 flex flex-col">
                  <Title>About our AI Solutions</Title> 
                  <Paragraph>
                    The goal is to empower businesses and busienss owners 
                    have a smooth experince while carrying out their jobs.
                    On our team we have great industry experts with innovative 
                    ideas to hernse the the goal of the business and provide a platform 
                    that adapts to your unique needs.
                  </Paragraph>

             <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">

                {/* Mission statement section */}
                    <Info 
                          title="Mission" 
                          description="Our mission is make the KitAI your one stop business solution" >
            <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-4 h-4 sm:w-5 sm:h-5"
              >
                <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
              </svg>
                    </Info> 


                    {/* Vision statement section */}

                    <Info 
                          title="Vision" 
                          description="Our vision is to reach all buinsess gobally
                                       with our AI tool for efficient daily business activity" >
            <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-4 h-4 sm:w-5 sm:h-5"
              >
                <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
              </svg>
                    </Info> 
                  </div>
             </div>
        </Container> 
  
      </section>

      );   
};
    
