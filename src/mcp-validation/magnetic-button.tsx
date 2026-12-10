import { MagneticButton } from "@farzadbagheri/fb-components/buttons";
import "@farzadbagheri/fb-components/buttons.css";

export default function Example() {
    return (
        <MagneticButton
      background="#ffffff"
      textColor="#08080a"
      strength={0.35}
    >
      Explore
    </MagneticButton>
    );
}