import { registerPlugin } from "@capacitor/core";

export interface IMatchingPlugin {
    execute: () => Promise<{ message: string }>;
}

const matchingPlugin = registerPlugin<IMatchingPlugin>("MatchingPlugin");
export default matchingPlugin;