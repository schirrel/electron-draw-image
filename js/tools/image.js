import board from "../board.js";
import Tool from "./tool.js";

export class Image extends Tool {
    constructor() {
        super();
        const electron = require('electron');
        this.name = "image";
        board.enableSelection();
        board.cursorDefault();
        this.ipcRenderer = electron.ipcRenderer;
        this.init();
    }

    destructor() {
        this.ipcRenderer.off('chosenFile', this.onFileChosen);
        super.destructor();
    }

    onFileChosen(event, base64) {
        const src = `data:image/jpg;base64,${base64}`
        fabric.Image.fromURL(src, (img) => {
            // Scale image to reasonable size if needed
            if (img.width > board.canvas.width / 2) {
                const scale = (board.canvas.width / 2) / img.width;
                img.scale(scale);
            }

            const pointer = board.canvas.getPointer(event);
            img.set({
                left: 0,
                top: 0
            });

            board.canvas.add(img);
            board.canvas.requestRenderAll();
        });
    }

    init() {
        this.ipcRenderer.once('chosenFile', this.onFileChosen);
        this.ipcRenderer.send('chooseFile');
    }
}
