import { registerPlugin } from "@capacitor/core";

export interface IChatPlugin {
    execute: () => Promise<{ message: string }>;
}

const chatPlugin = registerPlugin<IChatPlugin>("ChatPlugin");
export default chatPlugin;