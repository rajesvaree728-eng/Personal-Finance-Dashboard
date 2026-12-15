import type { LucideIcon } from "lucide-react";
import "./summarycard.css";

interface SummaryCardProps{
    title:string;
    value:string;
    icon:LucideIcon;
    color:string;
    description:string;
}
const SummCard=({
    title,
    value,
    icon:Icon,
    color,
    description,
}: SummaryCardProps)=>{
    return(
        <div className="summary-card">
            <div className="summary-card-header">
                <p>{title}</p>
                <div className="summary-icon" style={{backgroundColor:color}}>
                    <Icon size={22}/>
                </div>
            </div>
            <h2 className="summary-value">{value}</h2>
            <p className="summary-description">{description}</p>
        </div>
    );
};
export default SummCard;