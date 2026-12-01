// Render agent state in your app — "Writing back from the main view", the
// loose `ts` block, verbatim. harness: kept as its own file because the page
// prints it outside any component and wires it to nothing (no file name, no
// import, no @click). Nothing imports this file; `agent` and `CanvasState`
// are not defined here (the page never says where they come from).
//#region toggle-item
function toggleItem(id: string) {
  const currentAgent = agent.value;
  if (!currentAgent) return;

  const current = (currentAgent.state ?? {}) as Partial<CanvasState>;
  currentAgent.setState({
    ...current,
    items: (current.items ?? []).map((item) =>
      item.id === id ? { ...item, done: !item.done } : item,
    ),
  });
}
//#endregion
