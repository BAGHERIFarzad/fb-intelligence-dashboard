import { BlurReveal } from "@farzadbagheri/fb-components/text";
import "@farzadbagheri/fb-components/text.css";

export default function Example() {
    return (
        <BlurReveal
      color="#ffffff"
      fontSize={56}
      blur={14}
      distance={28}
      duration={0.8}
    >
      Interfaces worth remembering.
    </BlurReveal>
    );
}