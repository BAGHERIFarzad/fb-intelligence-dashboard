import { AnimatedCounter } from "@farzadbagheri/fb-components/data";
import "@farzadbagheri/fb-components/data.css";

export default function Example() {
    return (
        <AnimatedCounter
      value={128}
      duration={1.4}
      color="#ffffff"
      accent="#78ffab"
      fontSize={64}
    />
    );
}