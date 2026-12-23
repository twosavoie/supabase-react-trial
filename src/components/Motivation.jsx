import { useProfile } from "../ProfileContext";

export default function Motivation() {
  const { motivation } = useProfile();
  const text = motivation?.trim();

  if (!text) return null;

  return (
    <div className="motivation-container">
      <p className="motivation motivation-stmt" role="note">
        {text}
      </p>
    </div>
  );
}
