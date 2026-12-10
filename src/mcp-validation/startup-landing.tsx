import { StartupLanding } from "@farzadbagheri/fb-components/landing";
import "@farzadbagheri/fb-components/landing.css";

export default function Example() {
    return (
        <StartupLanding
      accent="#9b7cff"
      background="#09090c"
      radius={24}
      showMetrics
      showFeatures
    />
    );
}