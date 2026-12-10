import { MagneticCursor } from "@farzadbagheri/fb-components/motion";
import "@farzadbagheri/fb-components/motion.css";

export default function Example() {
    return (
        <MagneticCursor
      color="#9b7cff"
      size={12}
      ringSize={36}
      followSpeed={0.2}
      magneticStrength={0.35}
    >
    <button data-magnetic-target>
      Hover me
    </button>
  </MagneticCursor>
    );
}