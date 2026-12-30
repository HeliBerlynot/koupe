(() => {
  const C = window.KOUPE, $ = id => document.getElementById(id);
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-delai]").forEach(e => e.textContent = C.delai);

  // --- Démo : position sur la frise (%), personne cadrée, texte du clip
  const clips = [
    { at: 9, w: 5, x: 147, t: "7:12", d: "0:34", mots: "J'ai lancé sans rien savoir faire" },
    { at: 31, w: 6, x: 947, t: "19:40", d: "0:48", mots: "Mon premier client a dit non" },
    { at: 56, w: 5, x: 147, t: "34:05", d: "0:27", mots: "Commence avant d'être prêt" },
    { at: 82, w: 7, x: 947, t: "49:50", d: "0:52", mots: "Voilà ce que je referais demain" }
  ];
  for (let i = 0; i < 110; i++) {
    const b = el("i"); b.style.height = 14 + Math.abs(Math.sin(i * .73) * Math.cos(i * .21)) * 74 + "%"; $("wave").append(b);
  }
  let timer;
  const show = n => {
    const c = clips[n]; clearInterval(timer);
    [...$("cuts").children].forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    $("crop").style.left = c.x / 16 + "%";
    $("phoneSvg").setAttribute("viewBox", `${c.x} 0 506 900`);
    $("len").textContent = c.d;
    const spans = c.mots.split(" ").map(m => el("span", m));
    $("caption").replaceChildren(...spans.flatMap(s => [s, " "]));
    let i = 0; spans[0].className = "on";
    if (!calm) timer = setInterval(() => { spans[i].className = ""; i = (i + 1) % spans.length; spans[i].className = "on"; }, 420);
  };
  clips.forEach((c, i) => {
    const b = el("button"); b.type = "button"; b.style.left = c.at + "%"; b.style.width = c.w + "%";
    b.setAttribute("aria-label", `Extrait à ${c.t}, durée ${c.d} : ${c.mots}`);
    b.onclick = () => show(i); $("cuts").append(b);
  });
  show(1);

  // --- Offres
  const prix = o => `${o.prix} ${C.devise}`;
  C.offres.forEach((o, i) => {
    const p = el("article", null, "plan"), pr = el("p", prix(o) + " ", "price"), ul = el("ul"), a = el("a", `Choisir ${o.clips} clips`, "btn alt");
    pr.append(el("small", `pour ${o.clips} clips${o.id === "mois" ? " par mois" : ""}`));
    o.points.forEach(t => ul.append(el("li", t)));
    a.href = "#commande"; a.onclick = () => { $("o-" + o.id).checked = true; };
    p.append(el("h3", o.nom), pr, el("p", o.note, "note"), ul, a); $("plans").append(p);

    const l = el("label"), r = el("input"), s = el("span");
    Object.assign(r, { type: "radio", name: "offre", value: o.id, id: "o-" + o.id, required: true, checked: i === 0 });
    s.append(el("b", o.nom), prix(o)); l.append(r, s); $("choices").append(l);
  });

  // --- Commande : rien n'est envoyé sans une action du visiteur
  $("form").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target), o = C.offres.find(x => x.id === f.get("offre"));
    const texte = [
      "Commande Koupe", `Offre : ${o.nom}, ${o.clips} clips, ${prix(o)}${o.id === "mois" ? " par mois" : ""}`,
      `Nom : ${f.get("nom").trim()}`, `Contact : ${f.get("contact").trim()}`, `Vidéo : ${f.get("lien").trim()}`,
      `Réseaux : ${f.getAll("reseau").join(", ") || "à préciser"}`,
      f.get("notes").trim() && `Consignes : ${f.get("notes").trim()}`, "Droits sur la vidéo : confirmés"
    ].filter(Boolean).join("\n");
    $("brief").textContent = texte;
    const lien = (label, href) => { const a = el("a", label, "btn"); a.href = href; if (href.startsWith("https")) { a.target = "_blank"; a.rel = "noopener noreferrer"; } return a; };
    const actions = [], q = encodeURIComponent(texte);
    if (C.whatsapp) actions.push(lien("Envoyer par WhatsApp", `https://wa.me/${C.whatsapp.replace(/\D/g, "")}?text=${q}`));
    if (C.email) actions.push(lien("Envoyer par e-mail", `mailto:${C.email}?subject=${encodeURIComponent("Commande Koupe")}&body=${q.replace(/%0A/g, "%0D%0A")}`));
    const copy = el("button", "Copier le message", "btn alt"); copy.type = "button";
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(texte); copy.textContent = "Message copié"; }
      catch { getSelection().selectAllChildren($("brief")); copy.textContent = "Texte sélectionné, copie-le"; }
    };
    $("resultNote").textContent = actions.length ? "Relis ton message, puis envoie-le." : "L'envoi direct n'est pas encore ouvert. Ta commande n'a pas été transmise : copie le message pour le garder.";
    $("actions").replaceChildren(...actions, copy);
    $("result").hidden = false; $("result").focus({ preventScroll: true });
    $("result").scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  });
  $("form").addEventListener("input", () => { $("result").hidden = true; });
})();
