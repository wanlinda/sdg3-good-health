// Initialize SDG 3 1:1 presentation with dynamic history trail
const startId = cur();
if (!st.length) {
  st = [startId];
} else if (st[st.length - 1] !== startId) {
  st.push(startId);
}
saveHist();
fitStage();
render();