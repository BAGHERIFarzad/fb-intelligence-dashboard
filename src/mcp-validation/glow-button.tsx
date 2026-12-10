import { GlowButton } from "@farzadbagheri/fb-components/buttons";
import "@farzadbagheri/fb-components/buttons.css";

export default function Example() {
    return (
        <GlowButton
      background="#141419"
      textColor="#ffffff"
      glowColor="#9b7cff"
      glow={30}
    >
      Get started
    </GlowButton>
    );
}