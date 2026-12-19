import { useMotivationContext } from "../MotivationContext";

export default function Motivation() {
  const { motivation } = useMotivationContext();

  return (
    motivation && (
      <div className="motivation-container">
        <p className="motivation-stmt">{motivation}</p>
      </div>
    )
  );
}
