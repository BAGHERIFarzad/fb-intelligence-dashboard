import { GlowCursor } from "@farzadbagheri/fb-components/motion";
import "@farzadbagheri/fb-components/motion.css";

export default function Example() {
    return (
        <GlowCursor
      color="#9b7cff"
      size={34}
      blur={24}
      opacity={0.8}
      followSpeed={0.18}
    >
      <main>
        Your content
      </main>
    </GlowCursor>
    );
}