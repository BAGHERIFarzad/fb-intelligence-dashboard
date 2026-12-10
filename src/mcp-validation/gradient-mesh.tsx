import { GradientMesh } from "@farzadbagheri/fb-components/backgrounds";
import "@farzadbagheri/fb-components/backgrounds.css";

export default function Example() {
    return (
        <GradientMesh
      primary="#9b7cff"
      secondary="#587dff"
      accent="#ff76d8"
      background="#0d0d11"
      blur={80}
      speed={1}
    />
    );
}