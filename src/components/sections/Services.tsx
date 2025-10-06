import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { Service } from "../cards/Service";
import { services } from "../../utils/services-data";


export const Services = () => {
    return (
    <section id="services">
        {""}
        <Container className="space-y-10 md:space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
                <Title> Our AI Services</Title>
                <Paragraph>
                    Learn more about our services by patronizing us quickly,
                     you snooze , you lose its bett for you oh,,, our compititors are quack ....
                     from back yard they gat nothing on us, we are simply the best.
                </Paragraph>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {services.map((service, key)  => (
               <Service
                  key={key}
                  title= {service.title} 
                  description={service.description} 
                  icon={service.icon} 
                  />
                ))}
            </div>
        </Container>
    </section>
    );
};