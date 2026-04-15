import { Clipboard, closeMainWindow, environment, showHUD, showToast, Toast } from "@raycast/api";
import type { LaunchProps } from "@raycast/api";

const punctuationToSuffixMap: Readonly<Record<string, string>> = {
  "!": "exclamation",
  "?": "question",
  ".": "exclamation",
};

/**
 * Defines the argument values provided by the Raycast command.
 */
interface AmplifyArguments {
  readonly prompt: string;
}

/**
 * Converts arbitrary text into the :alphabet-white-* emoji sequence.
 */
const amplifyText = (inputText: string): string => {
  return Array.from(inputText)
    .map((character) => {
      if (/^[a-z]$/i.test(character)) {
        return `:alphabet-white-${character.toLowerCase()}:`;
      }

      const punctuationSuffix = punctuationToSuffixMap[character];
      if (punctuationSuffix) {
        return `:alphabet-white-${punctuationSuffix}:`;
      }

      return character;
    })
    .join("");
};

/**
 * Shows a failure toast only when the command is launched interactively.
 */
const showInteractiveFailure = async (message: string): Promise<void> => {
  if (environment.launchType === "background") {
    return;
  }

  await showToast({
    style: Toast.Style.Failure,
    title: "Amplify failed",
    message,
  });
};

/**
 * Executes the Amplify command locally, then copies the transformed text to the clipboard.
 */
export default async function Command(props: LaunchProps<{ arguments: AmplifyArguments }>) {
  const prompt = props.arguments.prompt.trim();

  if (!prompt) {
    await showInteractiveFailure("Enter text to amplify before running the command.");
    return;
  }

  const amplifiedText = amplifyText(prompt);
  await Clipboard.copy(amplifiedText);

  if (environment.launchType === "background") {
    return;
  }

  await closeMainWindow();
  await showHUD("Copied amplified text to clipboard");
}
