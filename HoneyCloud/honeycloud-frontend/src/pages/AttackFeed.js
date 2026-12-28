import {useLiveFeed} from "../hooks/useLiveFeed";

export default function AttackFeed() {
  const attacks = useLiveFeed();

  return (
    <div>
      <h2>Live Attack Feed</h2>
      {attacks.map((a, i) => (
        <div key={i} style={{ borderBottom: "1px solid gray" }}>
          <p>{a.ip}</p>
          <p>{a.type}</p>
        </div>
      ))}
    </div>
  );
}