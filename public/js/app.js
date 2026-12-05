(function () {
  "use strict";
  var h = React.createElement;
  function App() {
    return h("div", { className: "react-status", role: "status", "aria-live": "polite" },
      h("span", { className: "react-status-dot" }),
      h("span", null, "React frontend mounted"),
      h("span", { className: "react-status-divider" }),
      h("span", { className: "react-status-powered" }, "PANDA")
    );
  }
  var root = document.getElementById("root");
  if (root && window.React && window.ReactDOM) {
    ReactDOM.createRoot(root).render(h(App));
  }
})();