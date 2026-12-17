// Sui's workshop: a hash-routed page over data.js.
//   #/                      home: every group and its projects
//   #/g/<group>             one group
//   #/p/<group>/<proj>/<n>  one project, showing its item n (a live page or a README)
// Left/right arrows walk the whole site in order: home, group, each item of each project, next group...
(function () {
  var S = window.SITE, $ = function (id) { return document.getElementById(id); };
  var GH = "sui001";

  // Flatten into one walk order.
  var steps = [{ hash: "#/" }];
  S.groups.forEach(function (g) {
    steps.push({ hash: "#/g/" + g.id });
    g.projects.forEach(function (p) {
      var n = p.private ? 1 : p.items.length;
      for (var i = 0; i < n; i++) steps.push({ hash: "#/p/" + g.id + "/" + p.id + "/" + i });
    });
  });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function find(gid, pid) {
    var g = S.groups.filter(function (x) { return x.id === gid; })[0];
    var p = g && pid ? g.projects.filter(function (x) { return x.id === pid; })[0] : null;
    return { g: g, p: p };
  }
  function kinds(p) {
    if (p.private) return '<span class="kind priv">private</span>';
    return p.items.map(function (it) { return '<span class="kind ' + (it.page ? "page" : "readme") + '">' + esc(it.label) + "</span>"; }).join("");
  }
  function tile(g, p) {
    return '<div class="tile" style="--c:' + g.colour + '" data-go="#/p/' + g.id + "/" + p.id + '/0"><h3>' + esc(p.title) +
      (p.private ? " &#128274;" : "") + "</h3><p>" + esc(p.blurb || "") + '</p><div class="kinds">' + kinds(p) + "</div></div>";
  }
  function gsec(g, h) {
    return '<section class="gsec" style="--c:' + g.colour + '"><h2 data-go="#/g/' + g.id + '">' + esc(g.title) + "</h2><p>" +
      esc(g.blurb) + '</p><div class="tiles">' + g.projects.map(function (p) { return tile(g, p); }).join("") + "</div></section>";
  }

  // Sidebar
  $("nav").innerHTML = S.groups.map(function (g) {
    return '<div class="g" style="--c:' + g.colour + '" data-go="#/g/' + g.id + '" data-key="g/' + g.id + '">' + esc(g.title) + "</div>" +
      g.projects.map(function (p) {
        return '<a class="p" data-go="#/p/' + g.id + "/" + p.id + '/0" data-key="p/' + g.id + "/" + p.id + '">' + esc(p.title) +
          (p.private ? ' <span class="lock">&#128274;</span>' : "") + "</a>";
      }).join("");
  }).join("");

  // README rendering with links and images pointed back at GitHub.
  function renderReadme(el, repo, path) {
    path = path || "";
    var raw = "https://raw.githubusercontent.com/" + GH + "/" + repo + "/HEAD/" + path;
    var blob = "https://github.com/" + GH + "/" + repo + "/blob/HEAD/" + path;
    el.innerHTML = '<div class="md">Loading the read me from GitHub...</div>';
    fetch(raw + "README.md").then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (md) {
      var div = document.createElement("div");
      div.className = "md markdown-body";
      div.innerHTML = DOMPurify.sanitize(marked.parse(md));
      div.querySelectorAll("img[src]").forEach(function (img) {
        var s = img.getAttribute("src");
        if (!/^(https?:|data:|\/\/)/.test(s)) img.src = new URL(s, raw).href;
      });
      div.querySelectorAll("a[href]").forEach(function (a) {
        var h = a.getAttribute("href");
        if (h[0] === "#") return;
        if (!/^(https?:|mailto:|\/\/)/.test(h)) a.href = new URL(h, blob).href;
        a.target = "_blank"; a.rel = "noopener";
      });
      el.innerHTML = "";
      el.appendChild(div);
    }).catch(function () {
      el.innerHTML = '<div class="md">No read me found. <a target="_blank" href="https://github.com/' + GH + "/" + repo +
        '">Open the repo on GitHub</a>.</div>';
    });
  }

  function repoOf(p) {
    var it = (p.items || []).filter(function (x) { return x.readme; })[0];
    if (it) return { repo: it.readme, path: it.path || "" };
    var pg = (p.items || []).filter(function (x) { return x.page; })[0];
    var m = pg && pg.page.match(/sui001\.github\.io\/([^\/]+)\//);
    return m ? { repo: m[1], path: "" } : null;
  }

  function show() {
    var h = location.hash || "#/", parts = h.slice(2).split("/"), main = $("main"), crumb = "", key = "";
    main.scrollTop = 0;
    if (parts[0] === "g") {
      var g = find(parts[1]).g;
      if (!g) return go("#/");
      main.innerHTML = '<div class="group" style="--c:' + g.colour + '"><h1>' + esc(g.title) + "</h1><p>" + esc(g.blurb) +
        '</p><div class="tiles">' + g.projects.map(function (p) { return tile(g, p); }).join("") + "</div></div>";
      crumb = g.title; key = "g/" + g.id;
    } else if (parts[0] === "p") {
      var f = find(parts[1], parts[2]), g2 = f.g, p = f.p, n = parseInt(parts[3] || "0", 10) || 0;
      if (!p) return go("#/");
      crumb = g2.title + "  /  " + p.title; key = "p/" + g2.id + "/" + p.id;
      var src = repoOf(p);
      var ext = p.private ? "" : (src ? '<a class="ext" target="_blank" href="https://github.com/' + GH + "/" + src.repo +
        (src.path ? "/tree/HEAD/" + src.path : "") + '">On GitHub &#8599;</a>' : "");
      var tabs = p.private ? "" : p.items.map(function (it, i) {
        return '<button class="' + (i === n ? "on" : "") + '" data-go="#/p/' + g2.id + "/" + p.id + "/" + i + '">' + esc(it.label) + "</button>";
      }).join("");
      var cur = !p.private && p.items[n];
      if (cur && cur.page) ext = '<a class="ext" target="_blank" href="' + esc(cur.page) + '">Open full screen &#8599;</a>' + ext;
      main.innerHTML = '<div class="proj" style="--c:' + g2.colour + '"><div class="top"><h2>' + esc(p.title) + "</h2><p>" +
        esc(p.blurb || "") + '</p><div class="tabs">' + tabs + ext + '</div></div><div class="view" id="view"></div></div>';
      var view = $("view");
      if (p.private) view.innerHTML = '<div class="private">&#128274; This one lives in a private repo, so its details are not on this page. Ask me and I will show you.' +
        (p.locked || []).map(function (l) { return '<p><a class="lockedlink" target="_blank" rel="noopener" href="' + esc(l.url) + '">&#128274; ' + esc(l.label) + ' &#8599;</a><br><small>Opens only for Sui (needs Sui\'s sign-in).</small></p>'; }).join("") + "</div>";
      else if (cur.page) view.innerHTML = '<iframe src="' + esc(cur.page) + '" allow="fullscreen; autoplay; microphone; camera"></iframe>';
      else renderReadme(view, cur.readme, cur.path);
    } else {
      main.innerHTML = '<div class="home"><p class="intro">' + esc(S.intro) + "</p>" + S.groups.map(gsec).join("") + "</div>";
      crumb = "";
    }
    $("crumb").textContent = crumb;
    document.title = (crumb ? crumb + " | " : "") + S.title;
    document.querySelectorAll("nav .on").forEach(function (e) { e.classList.remove("on"); });
    var on = key && document.querySelector('nav [data-key="' + key + '"]');
    if (on) { on.classList.add("on"); on.scrollIntoView({ block: "nearest" }); }
    var i = idx();
    $("pos").textContent = (i + 1) + " / " + steps.length;
    $("prev").disabled = i <= 0; $("next").disabled = i >= steps.length - 1;
  }

  function idx() {
    var h = location.hash || "#/";
    if (h === "#/p/" + h.split("/").slice(2, 4).join("/")) h += "/0";
    for (var i = 0; i < steps.length; i++) if (steps[i].hash === h) return i;
    return 0;
  }
  function go(h) { if (location.hash === h) show(); else location.hash = h; }
  function step(d) { var i = idx() + d; if (i >= 0 && i < steps.length) go(steps[i].hash); }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-go]");
    if (t) { e.preventDefault(); go(t.getAttribute("data-go")); }
  });
  $("home").onclick = function () { go("#/"); };
  $("prev").onclick = function () { step(-1); };
  $("next").onclick = function () { step(1); };
  $("focus").onclick = function () { document.body.classList.toggle("focus"); };
  document.addEventListener("keydown", function (e) {
    if (e.target.closest("input, textarea, select") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); step(-1); }
    else if (e.key === "f" || e.key === "F") document.body.classList.toggle("focus");
    else if (e.key === "Home") go("#/");
  });
  window.addEventListener("hashchange", show);
  show();
})();
