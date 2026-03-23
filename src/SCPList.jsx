import { scps } from "./SCPs.js";
import { Link, useLocation } from "react-router";

export default function SCPList() {
    const query = new URLSearchParams(useLocation().search);
    const search = query.get("search")?.toLowerCase() || "";

    const filtered = scps.filter(scp =>
        scp.name.toLowerCase().includes(search) ||
        scp.scp_id.toLowerCase().includes(search)
    );

    return (
        <div className="container mt-4">
            <h2 className="mb-4">SCP Database</h2>

            <div className="row">
                {filtered.map((scp) => (
                    <div className="col-md-4 mb-4" key={scp.scp_id}>
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">{scp.name}</h5>
                                <h6 className="text-muted">{scp.scp_id}</h6>

                                <p>
                                    <strong>Class:</strong> {scp.object_class}
                                </p>

                                <p className="text-truncate">
                                    {scp.description}
                                </p>

                                <Link
                                    to={`/scps/${scp.scp_id}`}
                                    className="btn btn-primary"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <p>No SCPs found.</p>
            )}
        </div>
    );
}