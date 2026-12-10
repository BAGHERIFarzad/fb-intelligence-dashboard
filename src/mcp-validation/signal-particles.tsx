import { SignalParticles } from "@farzadbagheri/fb-components/backgrounds";
import "@farzadbagheri/fb-components/backgrounds.css";

export default function Example() {
    return (
        <SignalParticles
      color="#9b7cff"
      background="#0d0d11"
      density={42}
      size={2}
      speed={1}
      animated
    />
    );
}