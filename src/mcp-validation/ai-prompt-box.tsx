import { AiPromptBox } from "@farzadbagheri/fb-components/ai";
import "@farzadbagheri/fb-components/ai.css";

export default function Example() {
    return (
        <AiPromptBox
      placeholder="Ask anything..."
      background="#111116"
      accent="#9b7cff"
      textColor="#ffffff"
      radius={18}
      showModel
      showAttachment
    />
    );
}