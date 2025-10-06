import { Paragraph } from "../shared/Paragraph";

interface ServiceProps {
    title: string;
    description: string;
    icon: React.ReactNode;
}


export const Service = ({title, description, icon }: ServiceProps) => {
    return (
    <div>

        <div className="rounded-xl bg-gray-300 dark:bg-gray-800 p-3 text-heading-1 w-max relative"> 
            {" "}
            {icon}{" "}
             </div>
        <div className="mt-6 space-y-4 relative">
            <h2 className="text-lg md:text-xl font-semibold text-heading-2"> {title} </h2>
            <Paragraph> {description} </Paragraph>
        </div>
    </div>
    );
};