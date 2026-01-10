export default function Badge({ type }) {
    const base =
      "px-3 py-1 rounded-full text-sm font-semibold inline-block";
  
    const styles =
      type === "repetitive"
        ? "bg-green-100 text-green-700"
        : "bg-yellow-100 text-yellow-700";
  
    return (
      <span className={`${base} ${styles}`}>
        {type === "repetitive" ? "Repetitive" : "Human Review"}
      </span>
    );
  }
  