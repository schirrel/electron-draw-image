import { Selection } from './tools/selection.js';
import { Brush } from './tools/brush.js';
import { Rectangle } from "./tools/rectangle.js"
import { Line } from "./tools/line.js"
import { Text } from "./tools/text.js"
import { Image } from "./tools/image.js"
import { Save } from "./tools/save.js"

class FactoryTool {
    generateTool(name) {
        switch (name) {
            case 'save':
                return new Save();
            case 'image':
                return new Image();
            case 'selection':
                return new Selection();
            case 'brush':
                return new Brush();
            case 'rectangle':
                return new Rectangle();
            case 'line':
                return new Line();
            case 'text':
                return new Text();
        }
    }
}

export default new FactoryTool();