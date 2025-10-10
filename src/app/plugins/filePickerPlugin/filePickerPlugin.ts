import { registerPlugin } from "@capacitor/core";

export interface IFilePickerPlugin {
    execute: () => Promise<{ message: string }>;
}

const filePickerPlugin = registerPlugin<IFilePickerPlugin>("FilePickerPlugin");
export default filePickerPlugin;