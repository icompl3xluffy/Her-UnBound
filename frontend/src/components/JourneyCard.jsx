import { Link } from "react-router-dom";

export default function JourneyCard({ journey }) {
 

    return(
        <div className="card">
            <Link to= {`/journeys/${journey._id}`} className="journey-card">
                <h3>{journey.name}</h3>
                <p className="category">{journey.category}<span className="status">{journey.status}</span></p>
                {journey.description && <p>{journey.description}</p>}
            </Link>
        </div>
    );
}
