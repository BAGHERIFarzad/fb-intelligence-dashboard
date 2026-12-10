import { RadialProgress } from "@farzadbagheri/fb-components/data";
import "@farzadbagheri/fb-components/data.css";

export default function Example() {
    return (
        <RadialProgress
      value={72}
      size={160}
      strokeWidth={10}
      color="#9b7cff"
      trackColor="#292932"
      animated
      ariaLabel="Profile completion"
    />
    );
}