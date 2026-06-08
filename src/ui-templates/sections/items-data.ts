import * as BUI from "@thatopen/ui";
import * as OBC from "@thatopen/components";
import * as CUI from "@thatopen/ui-obc"
import * as OBF from "@thatopen/components-front"

export interface ItemsDataPanelState {
  components: OBC.Components;
}

export const itemsDataPanelTemplate: BUI.StatefullComponent<
  ItemsDataPanelState
> = (state) => {
  const components = state?.components;
  if (!components) {
    return BUI.html`<bim-panel-section fixed label="Selection Data">
      <div>No components available yet.</div>
    </bim-panel-section>`;
  }

  const highlighter = components.get(OBF.Highlighter);
  if (!highlighter) {
    return BUI.html`<bim-panel-section fixed label="Selection Data">
      <div>No highlighter component available.</div>
    </bim-panel-section>`;
  }

  const [propsTable, updatePropsTable] = CUI.tables.itemsData({
    components,
    modelIdMap: {},
  });
  propsTable.preserveStructureOnFilter = true;
  propsTable.indentationInText = false;
  

  highlighter.events.select.onHighlight.add((modelIdMap) => {
    updatePropsTable({ modelIdMap });
  });

  highlighter.events.select.onClear.add(() => {
    updatePropsTable({ modelIdMap: {} });
  });

  return BUI.html`<bim-panel-section fixed label="Selection Data">
    ${propsTable}
  </bim-panel-section>`;
};
