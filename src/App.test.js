import { act } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("renders without crashing", async () => {
  const div = document.createElement("div");
  const root = createRoot(div);

  await act(async () => {
    root.render(<App />);
  });

  expect(div.textContent).toContain("Enviar");

  await act(async () => {
    root.unmount();
  });
});
