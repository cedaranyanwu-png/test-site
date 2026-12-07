(function () {
  "use strict";
  var h = React.createElement;

  function Status() {
    return h("div", { className: "react-status", role: "status", "aria-live": "polite" },
      h("span", { className: "react-status-dot" }),
      h("span", null, "React frontend mounted"),
      h("span", { className: "react-status-divider" }),
      h("span", { className: "react-status-powered" }, "PANDA")
    );
  }

  function AuthApp() {
    var _mode = React.useState("register"), mode = _mode[0], setMode = _mode[1];
    var _user = React.useState(null), user = _user[0], setUser = _user[1];
    var _name = React.useState(""), name = _name[0], setName = _name[1];
    var _email = React.useState(""), email = _email[0], setEmail = _email[1];
    var _password = React.useState(""), password = _password[0], setPassword = _password[1];
    var _message = React.useState(""), message = _message[0], setMessage = _message[1];
    var _busy = React.useState(false), busy = _busy[0], setBusy = _busy[1];

    React.useEffect(function () {
      fetch("/api/profile", { credentials: "same-origin" })
        .then(function (res) { return res.json(); })
        .then(function (data) { if (data.ok) setUser(data.user); })
        .catch(function () {});
    }, []);

    function submit(event) {
      event.preventDefault();
      setBusy(true);
      setMessage("");
      var payload = mode === "register"
        ? { name: name.trim(), email: email.trim(), password: password }
        : { email: email.trim(), password: password };
      fetch(mode === "register" ? "/api/register" : "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().then(function (data) {
            if (!res.ok) throw new Error(data.message || "Request failed.");
            return data;
          });
        })
        .then(function (data) {
          setUser(data.user);
          setPassword("");
          setMessage(data.message || "You are signed in.");
        })
        .catch(function (error) { setMessage(error.message); })
        .finally(function () { setBusy(false); });
    }

    function logout() {
      fetch("/api/logout", { method: "POST", credentials: "same-origin" })
        .then(function () { setUser(null); setMode("login"); setMessage("You have been logged out."); })
        .catch(function () { setMessage("Unable to log out. Please try again."); });
    }

    if (user) {
      return h("div", { className: "auth-signed-in" },
        h("div", { className: "auth-avatar" }, (user.name || "U").charAt(0).toUpperCase()),
        h("div", { className: "auth-kicker" }, "ACCOUNT ACTIVE"),
        h("h3", null, "Welcome, " + user.name),
        h("p", null, user.email),
        h("p", { className: "auth-feedback" }, message || "You are securely signed in."),
        h("button", { className: "auth-submit", type: "button", onClick: logout }, "Sign out")
      );
    }

    return h("div", null,
      h("div", { className: "auth-tabs" },
        h("button", { type: "button", className: mode === "register" ? "active" : "", onClick: function () { setMode("register"); setMessage(""); } }, "Create account"),
        h("button", { type: "button", className: mode === "login" ? "active" : "", onClick: function () { setMode("login"); setMessage(""); } }, "Sign in")
      ),
      h("h3", { className: "auth-title" }, mode === "register" ? "Get started" : "Welcome back"),
      h("p", { className: "auth-subtitle" }, mode === "register" ? "Create your PANDA Studio account." : "Enter your details to continue."),
      h("form", { onSubmit: submit, className: "auth-form" },
        mode === "register" ? h("label", null, "Full name",
          h("input", { type: "text", value: name, onChange: function (e) { setName(e.target.value); }, placeholder: "Your name", autoComplete: "name", required: true })
        ) : null,
        h("label", null, "Email address",
          h("input", { type: "email", value: email, onChange: function (e) { setEmail(e.target.value); }, placeholder: "you@example.com", autoComplete: "email", required: true })
        ),
        h("label", null, "Password",
          h("input", { type: "password", value: password, onChange: function (e) { setPassword(e.target.value); }, placeholder: "At least 8 characters", autoComplete: mode === "register" ? "new-password" : "current-password", minLength: mode === "register" ? 8 : 1, required: true })
        ),
        message ? h("p", { className: "auth-feedback", role: "status" }, message) : null,
        h("button", { className: "auth-submit", type: "submit", disabled: busy }, busy ? "Please wait..." : (mode === "register" ? "Create account" : "Sign in"))
      )
    );
  }

  var statusRoot = document.getElementById("root");
  if (statusRoot && window.React && window.ReactDOM) ReactDOM.createRoot(statusRoot).render(h(Status));
  var authRoot = document.getElementById("auth-root");
  if (authRoot && window.React && window.ReactDOM) ReactDOM.createRoot(authRoot).render(h(AuthApp));
})();