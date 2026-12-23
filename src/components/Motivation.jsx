import { useMotivationContext } from "../MotivationContext";

export default function Motivation() {
  const { motivation } = useMotivationContext();
  const text = motivation?.trim();

  if (!text) return null;

  return (
    text && (
      <div className="motivation-container">
        <p className="motivation-stmt" role="note">
          {text}
        </p>
      </div>
    )
  );
}
