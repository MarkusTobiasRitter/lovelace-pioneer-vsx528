class PioneerVsx528Card extends HTMLElement {
  static getStubConfig() {
    return { entity: "media_player.pioneer_vsx_528", title: "Pioneer VSX-528" };
  }

  setConfig(config) {
    if (!config || !config.entity) {
      throw new Error("Bitte eine media_player Entität angeben.");
    }
    this._config = { title: "Pioneer VSX-528", ...config };
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this._build();
    }
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  getCardSize() {
    return 6;
  }

  _build() {
    this.shadowRoot.innerHTML = `
    <style>
      :host {display:block;color:#dce9f0;font-family:Arial,Helvetica,sans-serif}
      ha-card {display:block;padding:18px;background:linear-gradient(150deg,#30343a,#15191e 62%,#252a30);color:#e6edf3;border:1px solid #4b5158;border-radius:17px;box-shadow:inset 0 1px 1px #737a8133,0 12px 32px #0005;overflow:hidden}
      .header,.row,.volume,.nav,.modes {display:flex;align-items:center;gap:10px}
      .header {background:linear-gradient(160deg,#11191e,#05090c);border:1px solid #52616a;border-radius:11px;padding:17px;margin-bottom:18px;box-shadow:inset 0 0 18px #1c678126;justify-content:space-between;min-height:65px}
      .title {font-size:1.1rem;letter-spacing:.16em;font-weight:800;color:#d8e8f0;text-transform:uppercase}
      .sub {font-size:.78rem;color:#96b5c4;letter-spacing:.04em}
      #status {color:#69d8ee;margin-top:7px;text-shadow:0 0 10px #37c6e455}
      button,select,input {box-sizing:border-box;max-width:100%;border:1px solid #505d69;border-radius:8px;background:linear-gradient(#343c45,#20272e);color:#eef6fa;padding:11px 13px;font:inherit}
      button,select {cursor:pointer}button {transition:background .15s,border-color .15s}
      button:active {background:#126080}button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid #5ed6f1;outline-offset:2px}
      button:disabled {opacity:.4;cursor:default}
      #powerBtn {border-radius:50px;min-width:70px;border-color:#b78569;background:radial-gradient(circle at 40% 30%,#a55c40,#3e2220);box-shadow:0 0 12px #c76b3a44;font-weight:bold}
      .row {margin:12px 0;flex-wrap:wrap}/* Geschlossene Dropdowns */
      #sourceSelect,
      .fav-row select {
        background: #252a30;
        color: #8fe4ff;
        border: 1px solid #47809a;
        color-scheme: dark;
      }
      
      /* Aufgeklappte Dropdown-Einträge */
      #sourceSelect option,
      .fav-row select option {
        background-color: #252a30;
        color: #8fe4ff;
      }
      #muteBtn {
        margin-left: 12px;
        min-width: 90px;
      }
      #cancelFavBtn {
        background: #252a30;
        color: #aab7c2;
        border: 1px solid #505d69;
      }
      
      #cancelFavBtn:hover {
        background: #39434d;
        color: #ffffff;
      }

      .modes {margin:17px 0;flex-wrap:wrap;gap:8px}.modes button {flex:1;min-width:130px;font-size:.84rem;letter-spacing:.02em}
      .volume {justify-content:space-between;background:linear-gradient(120deg,#10181d,#242c33);padding:14px;border:1px solid #394d58;border-radius:12px;margin:14px 0;flex-wrap:wrap}
      .vol-controls {display:flex;align-items:center;gap:12px}.vol-value {min-width:56px;text-align:center;font-weight:800;color:#7fe1ff;font-size:1.15rem;font-variant-numeric:tabular-nums}
      button.vol-btn {min-width:45px;border-radius:50%;font-size:1.25rem;font-weight:bold;padding:8px}
      .menu {margin-top:18px;border-top:1px solid #53606b;padding-top:14px}
      #menuTitle {color:#9ee8ff;letter-spacing:.04em}
      .list {display:flex;flex-direction:column;gap:7px;margin:12px 0}
      .item {text-align:left;width:100%;background:#18242c;border-color:#364b57}
      .item.selected {border-color:#68d8ff;background:#214153;font-weight:700}
      .card-box {padding:15px;border-radius:10px;background:linear-gradient(160deg,#0a161d,#142a34);border:1px solid #35576a;line-height:1.6;color:#aee8ff;overflow-wrap:anywhere}
      .fav-box {margin-top:12px;padding-top:12px;border-top:1px solid #416073}
      .fav-row {display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.fav-row select,.fav-row input {flex:1;min-width:135px}
      .fav-msg {margin-top:8px;font-size:.85rem;color:#a7e6c1}
      .nav {flex-wrap:wrap;margin-top:12px}
      [hidden] {display:none!important}
      @media(max-width:430px) {ha-card{padding:12px}.header{padding:12px}.title{font-size:.95rem}.modes button{min-width:95px}.volume{gap:10px}}
    </style>
    <ha-card>
    <div class="header">
    <div>
    <div class="title" id="title"></div>
    <div class="sub" id="status"></div>
    </div>
    <button id="powerBtn"></button>
    </div>

    <div class="row">
      <select id="sourceSelect"></select>
    </div>

    <div class="modes">
    <button id="autoDirectBtn" data-mode="Auto / Direct">Auto / Direct ↻</button>
    <button id="alcStandardBtn" data-mode="ALC / Standard">ALC / Standard ↻</button>
    <button id="advSurroundBtn" data-mode="Advanced Surround">Advanced Surround ↻</button>
    </div>

    <div class="volume">
    <span class="sub">Lautstärke</span>
    <div class="vol-controls">
      <button class="vol-btn" id="volDownBtn" title="Leiser">−</button>
      <span class="vol-value" id="volText">0 %</span>
      <button class="vol-btn" id="volUpBtn" title="Lauter">+</button>
      <button id="muteBtn">Stumm</button>
    </div>
    </div>

    <div class="menu" id="menuBox" hidden>
    <div class="row" style="justify-content: space-between;">
    <strong id="menuTitle">Internet Radio</strong>
    <div class="nav">
    <button id="backBtn">Zurück</button>
    <button id="refreshBtn">Aktualisieren</button>
    </div>
    </div>
    <div id="menuBody"></div>
    <div class="row" id="pager" style="justify-content: space-between;">
    <button id="prevBtn">◀ Vorherige</button>
    <span class="sub" id="pageInfo"></span>
    <button id="nextBtn">Nächste ▶</button>
    </div>
    </div>
    </ha-card>
    `;

    const $ = (id) => this.shadowRoot.getElementById(id);
    $("powerBtn").onclick = () => this._call("media_player", this._isOn() ? "turn_off" : "turn_on");
    $("muteBtn").onclick = () => this._call("media_player", "volume_mute", { is_volume_muted: !this._entity().attributes.is_volume_muted });
    $("sourceSelect").onchange = (e) => this._call("media_player", "select_source", { source: e.target.value });
    $("autoDirectBtn").onclick = () => this._soundMode("Auto / Direct");
    $("alcStandardBtn").onclick = () => this._soundMode("ALC / Standard");
    $("advSurroundBtn").onclick = () => this._soundMode("Advanced Surround");
    $("volDownBtn").onclick = () => this._call("media_player", "volume_down");
    $("volUpBtn").onclick = () => this._call("media_player", "volume_up");
    $("backBtn").onclick = () => this._menu("back");
    $("refreshBtn").onclick = () => this._menu("refresh");
    $("prevBtn").onclick = () => this._menu("previous");
    $("nextBtn").onclick = () => this._menu("next");
  }

  _entity() {
    return this._hass?.states?.[this._config.entity];
  }

  _isOn() {
    return this._entity()?.state === "on";
  }

  _call(domain, service, data = {}) {
    return this._hass.callService(domain, service, { entity_id: this._config.entity, ...data });
  }

  _soundMode(mode) {
    this._hass.callService("pioneer_vsx528", "sound_group", { mode });
  }

  _menu(action, index) {
    const data = { action };
    if (index !== undefined) data.index = index;
    this._hass.callService("pioneer_vsx528", "menu", data);
  }

  _render() {
    if (!this.shadowRoot || !this._hass) return;
    const entity = this._entity();
    const $ = (id) => this.shadowRoot.getElementById(id);
    $("title").textContent = this._config.title;
    if (!entity || entity.state === "unavailable") {
      $("status").textContent = "Nicht erreichbar";
      return;
    }

    const attrs = entity.attributes;
    const on = entity.state === "on";
    $("status").textContent = `${on ? "Eingeschaltet" : "Standby"}${attrs.source ? " • " + attrs.source : ""}`;
    $("powerBtn").textContent = on ? "Ausschalten" : "Einschalten";
    $("powerBtn").className = on ? "" : "primary";

    // Fallback for a missing source_list attribute. Keep the receiver's
    // current source visible even if the backend reports a reduced list.
    const defaultSources = ["CD", "Tuner", "DVD", "TV", "SAT/CBL", "DVR/BDR", "iPod/USB", "BD", "Adapter Port", "Internet Radio", "Media Server", "Game"];
    const reported = Array.isArray(attrs.source_list) ? attrs.source_list : [];
    const sources = (reported.length ? [...reported] : [...defaultSources]).filter(name => !["Video", "Pandora", "Favorites"].includes(name));
    if (attrs.source && !["Video", "Pandora", "Favorites"].includes(attrs.source) && !sources.includes(attrs.source)) sources.unshift(attrs.source);
    const sourceSelect = $("sourceSelect");
    const sourceSignature = JSON.stringify(sources);
    if (sourceSelect.dataset.sources !== sourceSignature) {
      sourceSelect.replaceChildren(...sources.map(name => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        return option;
      }));
      sourceSelect.dataset.sources = sourceSignature;
    }
    if (attrs.source && sourceSelect.value !== attrs.source && this.shadowRoot.activeElement !== sourceSelect) sourceSelect.value = attrs.source;
    sourceSelect.disabled = !on;

    $("muteBtn").textContent = attrs.is_volume_muted ? "Ton an" : "Stumm";
    $("muteBtn").disabled = !on;

    $("autoDirectBtn").disabled = !on;
    $("alcStandardBtn").disabled = !on;
    $("advSurroundBtn").disabled = !on;

    const pct = Math.round((attrs.volume_level || 0) * 100);
    $("volText").textContent = `${pct} %`;
    $("volDownBtn").disabled = !on;
    $("volUpBtn").disabled = !on;

    const active = on && attrs.source === "Internet Radio";
    $("menuBox").hidden = !active;
    if (!active) return;

    $("menuTitle").textContent = attrs.netradio_title || "Internet Radio";
    const body = $("menuBody");
    const pager = $("pager");

if (
  ["02", "06"].includes(String(attrs.netradio_screen_type)) ||
  (
    attrs.netradio_playback?.station &&
    (!attrs.netradio_items || attrs.netradio_items.length === 0)
  )
) {
    
    // if (attrs.netradio_screen_type === "02") {
    //   pager.hidden = false;
    //   $("pageInfo").textContent = "";
    //   $("prevBtn").disabled = true;
    //   $("nextBtn").disabled = true;
    //   const pb = attrs.netradio_playback || {};
    //   const station = pb.station || "";
    //   const isFav = attrs.ytuner_is_favorite === true;
    //   const genres = attrs.ytuner_genres || [];

    //   if (this._lastStation !== station) {
    //     this._lastStation = station;
    //     this._favExpanded = false;
    //     this._favStatus = "";
    //     this._lastPlaybackKey = null;
    //   }

      // Never replace the favorite form while it is open. HA can call
      // set hass repeatedly as status/metadata arrives from the receiver.
      // Preserve the actual DOM nodes (focus, select state and typed text).
      
      const formOpen = this._favExpanded &&
        body.querySelector("#favGenreSelect");
      
      if (formOpen && this._formStation === station &&
          !this._forcePlaybackRender) {
        return;
      }
      
      this._forcePlaybackRender = false;

      const playbackKey = JSON.stringify({station, pb, isFav, genres, expanded: !!this._favExpanded, status: this._favStatus || ""});
      if (this._lastPlaybackKey === playbackKey) return;
      this._lastPlaybackKey = playbackKey;
      this._formStation = station;

      const genreOptions = genres
      .map((g) => `<option value="${g}">${g}</option>`)
      .join("");

      body.innerHTML = `
      <div class="card-box">
      <div><strong>Wiedergabe</strong></div>
      <div>${station || "Unbekannter Sender"}</div>
      <div class="sub">${pb.description || ""}</div>
      <div class="sub">${pb.bitrate || ""}</div>
      ${
        station && !isFav
        ? `
        <div class="fav-box">
        ${
          !this._favExpanded
          ? `<button id="openFavBtn">★ Zu Favoriten hinzufügen</button>`
          : `
          <div class="sub">Kategorie / Genre in stations.ini:</div>
          <div class="fav-row">
          <select id="favGenreSelect">
          ${genreOptions}
          <option value="__new__">+ Neues Genre anlegen…</option>
          </select>
          <input id="favNewGenreInput" type="text" placeholder="Neues Genre (z. B. Rock)" ${genres.length ? "hidden" : ""} />
          <button class="primary" id="saveFavBtn">Speichern</button>
          <button id="cancelFavBtn">Abbrechen</button>
          </div>
          `
        }
        ${this._favStatus ? `<div class="fav-msg">${this._favStatus}</div>` : ""}
        </div>
        `
        : station && isFav
        ? `<div class="fav-box sub">★ Bereits in YTuner-Favoriten gespeichert</div>`
        : ""
      }
      </div>
      `;

      const openBtn = body.querySelector("#openFavBtn");
      if (openBtn) {
        openBtn.onclick = () => {
          this._favExpanded = true;
          this._lastPlaybackKey = null;
          this._render();
        };
      }

      const genreSelect = body.querySelector("#favGenreSelect");
      const newGenreInput = body.querySelector("#favNewGenreInput");
      if (genreSelect && newGenreInput) {
        genreSelect.onchange = () => {
          newGenreInput.hidden = genreSelect.value !== "__new__";
        };
      }

      const cancelBtn = body.querySelector("#cancelFavBtn");
      
      if (cancelBtn) {
        cancelBtn.onclick = () => {
          this._favExpanded = false;
          this._favStatus = "";
          this._lastPlaybackKey = null;
          this._forcePlaybackRender = true;
          this._render();
        };
      }  

      const saveBtn = body.querySelector("#saveFavBtn");
      if (saveBtn) {
        saveBtn.onclick = async () => {
          let chosenGenre = genreSelect ? genreSelect.value : "";
          if (!chosenGenre || chosenGenre === "__new__") {
            chosenGenre = newGenreInput ? newGenreInput.value.trim() : "";
          }
          if (!chosenGenre) {
            this._favStatus = "Bitte ein Genre auswählen oder eingeben.";
            this._render();
            return;
          }
          saveBtn.disabled = true;
          this._favStatus = "Suche Stream-URL & speichere…";
          try {
            await this._hass.callService("pioneer_vsx528", "add_favorite", {
              genre: chosenGenre,
            });
            this._favExpanded = false;
            this._favStatus = `✓ Unter [${chosenGenre}] gespeichert (YTuner ggf. neu laden).`;
          } catch (err) {
            this._favStatus = `Fehler: ${err.message || err}`;
          }
          this._lastPlaybackKey = null;
          if (!this._favExpanded) this._render();
          if (this._favExpanded) {
            const msg = body.querySelector(".fav-msg");
            if (msg) msg.textContent = this._favStatus;
            else { const m = document.createElement("div"); m.className = "fav-msg"; m.textContent = this._favStatus; body.querySelector(".fav-box")?.append(m); }
          }
        };
      }
      return;
    }

    const rawItems = attrs.netradio_items || [];
    const items = rawItems.filter(
      (item) => !/^bookmarks?$/i.test((item.label || "").trim())
    );

    if (!items.length) {
      pager.hidden = false;
      $("pageInfo").textContent = "";
      $("prevBtn").disabled = true;
      $("nextBtn").disabled = true;
      body.innerHTML = `<div class="sub">Menü wird geladen…</div>`;
      return;
    }

    pager.hidden = false;
    $("pageInfo").textContent = `${attrs.netradio_start || 1}-${attrs.netradio_end || rawItems.length} von ${attrs.netradio_total || rawItems.length}`;
    $("prevBtn").disabled = (attrs.netradio_start || 1) <= 1;
    $("nextBtn").disabled = (attrs.netradio_end || 0) >= (attrs.netradio_total || 0);

    body.innerHTML = `<div class="list">${items
      .map(
        (item) =>
        `<button class="item ${item.selected ? "selected" : ""}" data-index="${item.index}">${item.index}. ${item.label}</button>`
      )
      .join("")}</div>`;
      body.querySelectorAll("button[data-index]").forEach((btn) => {
        btn.onclick = () => this._menu("select", Number(btn.dataset.index));
      });
  }
}

customElements.define("pioneer-vsx528-card", PioneerVsx528Card);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "pioneer-vsx528-card",
  name: "Pioneer VSX-528 Card",
  description: "Steuerung und Internetradio-Menü für den Pioneer VSX-528",
});
