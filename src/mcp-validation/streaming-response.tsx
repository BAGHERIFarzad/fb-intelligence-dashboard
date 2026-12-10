import { StreamingResponse } from "@farzadbagheri/fb-components/ai";
import "@farzadbagheri/fb-components/ai.css";

export default function Example() {
    return (
        <StreamingResponse
      accent="#9b7cff"
      textColor="#ffffff"
      speed={24}
      showCursor
      showStatus
    />
    );
}