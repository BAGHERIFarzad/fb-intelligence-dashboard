import { AuroraGrid } from "@farzadbagheri/fb-components/backgrounds";
import "@farzadbagheri/fb-components/backgrounds.css";

export default function Example() {
    return (
        <AuroraGrid
      gridColor="#6655ff"
      auroraColor="#9b7cff"
      background="#08080b"
      gridSize={42}
      glow={30}
      speed={1}
      animated
    />
    );
}