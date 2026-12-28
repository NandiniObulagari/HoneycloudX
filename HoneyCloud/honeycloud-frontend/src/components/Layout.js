import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div>
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to="/">Dashboard</Link>
        <Link to="/feed">Attack Feed</Link>
        <Link to="/incidents">Incidents</Link>
      </nav>
      <div>{children}</div>
    </div>
  );
}