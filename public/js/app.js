(function () {
  "use strict";
  var h = React.createElement;
  function App() {
    return h(React.Fragment, null,
      h("div", { className: "react-ready", "aria-hidden": "true" })
    );
  }
  var root = document.getElementById("root");
  if (root) ReactDOM.createRoot(root).render(h(App));
})();