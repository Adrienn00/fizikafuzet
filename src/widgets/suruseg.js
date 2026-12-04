/** Sűrűség-labor: anyag és térfogat → tömeg, úszik-e a vízben. */

export default function suruseg(el) {
  const M = [["parafa", 0.24], ["fenyőfa", 0.5], ["jég", 0.9], ["víz", 1], ["alumínium", 2.7], ["vas", 7.8], ["réz", 8.9], ["ólom", 11.3], ["arany", 19.3]];
  el.innerHTML = `<h3>Sűrűség-labor</h3><p class="small">Válassz anyagot és térfogatot! Kiszámoljuk a tömegét (m = ρ · V), és megnézzük, úszik-e a vízben.</p>
   <div class="row"><label>Anyag <select id="sMat">${M.map((m, i) => `<option value="${i}">${m[0]} (${String(m[1]).replace(".", ",")} g/cm³)</option>`).join("")}</select></label>
   <label>Térfogat <input id="sV" type="range" min="5" max="40" step="5" value="20"> <span class="readout" id="sVo"></span></label></div>
   <svg viewBox="0 0 400 230" width="400" height="230"><rect x="120" y="20" width="160" height="200" fill="none" stroke="var(--ink-soft)" stroke-width="3"/>
   <rect id="sWater" x="122" width="156" fill="#7fb2ff" opacity=".45"/><text id="sLvl" x="290" font-size="12" fill="var(--ink)"></text><rect id="sObj" x="175" width="50" rx="4"/></svg>
   <div class="readout" id="sOut"></div>`;
  const water0 = 60; // cm³
  function render(){
    const [name, rho] = M[+el.querySelector("#sMat").value], V = +el.querySelector("#sV").value, m = rho*V;
    el.querySelector("#sVo").textContent = V + " cm³";
    const k = 1.6, floats = rho < 1, sub = floats ? V*rho : V, level = water0 + sub, h = V*1.4;
    const yLevel = 220 - level*k; const w = el.querySelector("#sWater"); w.setAttribute("y", yLevel); w.setAttribute("height", 220 - yLevel);
    const lv = el.querySelector("#sLvl"); lv.setAttribute("y", yLevel + 4); lv.textContent = Math.round(level) + " cm³";
    const o = el.querySelector("#sObj"), top = floats ? yLevel - h*(1 - rho) : 218 - h;
    o.setAttribute("y", top); o.setAttribute("height", h); o.setAttribute("fill", rho < 1 ? "#c8a165" : rho > 15 ? "#e0b84a" : rho > 8 ? "#b87333" : "#9aa5b1");
    el.querySelector("#sOut").innerHTML = `m = ρ · V = ${String(rho).replace(".", ",")} g/cm³ · ${V} cm³ = <b>${(+m.toFixed(2)).toLocaleString("hu-HU")} g</b> · ` +
      (rho < 1 ? `<b>úszik</b>, mert sűrűsége kisebb a vízénél; ${Math.round(rho*100)}%-a merül a víz alá.` : rho === 1 ? "lebeg a vízben." : `<b>elsüllyed</b>; a víz szintje ${water0} cm³-ről ${water0 + V} cm³-re emelkedik, a különbség a test térfogata.`);
  }
  el.querySelectorAll("select,input").forEach(i => i.oninput = render); render();
}
