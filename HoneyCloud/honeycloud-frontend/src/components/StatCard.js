export default function StatCard({ title, value }) {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc" }}>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}