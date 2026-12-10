import { SaasLaunchHero } from "@farzadbagheri/fb-components/heroes";
import "@farzadbagheri/fb-components/heroes.css";

export default function Example() {
    return (
        <SaasLaunchHero
      accent="#9b7cff"
      background="#09090c"
      headlineSize={84}
      showSecondary
      showProof
    />
    );
}