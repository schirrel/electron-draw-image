import board from "../board.js";
import Tool from "./tool.js";

export class Save extends Tool {
    constructor() {
        super();
        const electron = require('electron');

        this.name = "save";
        this._save = null;

        board.disableSelection();
        board.cursorDefault();
        this.ipcRenderer = electron.ipcRenderer;
        this.init();
    }

    destructor() {
        super.destructor();
        this.ipcRenderer.off('savePath', this.onSavePath);
        this._save = null;
    }

    onSavePath(event, filepath) {
        console.log(filepath);
    }

    async init() {
        // Get the DataUrl from the Canvas
        const url = board.canvas.toDataURL('image/jpg', 0.8);
        // remove Base64 stuff from the Image
        const base64Data = url.replace(/^data:image\/png;base64,/, "");
        console.log(base64Data);
        // const fs = require('fs');
        // fs.writeFile("test.png", base64Data, 'base64', function (err) {
        //     console.log(err);
        // });

        this.ipcRenderer.once('savePath', this.onSavePath);
        this.ipcRenderer.send('getSavePath', {
            base64: base64Data,
        });
    }
}