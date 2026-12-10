import { DotMatrix } from "@farzadbagheri/fb-components/backgrounds";
import "@farzadbagheri/fb-components/backgrounds.css";

export default function Example() {
    return (
        <DotMatrix
      color="#9b7cff"
      background="#0d0d11"
      dotSize={2}
      gap={18}
      opacity={0.5}
    />
    );
}