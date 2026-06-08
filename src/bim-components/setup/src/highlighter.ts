import * as OBC from "@thatopen/components";
import * as OBF from "@thatopen/components-front";
import * as THREE from "three";

export const setupHighlighter = (components: OBC.Components, world: OBC.World) => {
    components.get(OBC.Raycasters).get(world);
    const highlighter = components.get(OBF.Highlighter);
    highlighter.setup({
    world,
    selectEnabled: true,
    autoHighlightOnClick: true,
    selectMaterialDefinition: {
        // you can change this to define the color of your highligthing
        color: new THREE.Color("#bcf124"),
        opacity: 1,
        transparent: false,
        renderedFaces: 0,
    },
    });
  
}