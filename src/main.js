// =============================================================
// Main - Orquestrador Principal da Extensão (IDS Saúde)
// =============================================================

import { panelEngine } from "../core/src/core/panelEngine.js";
import { idsAdapter } from "./adapters/idsAdapter.js";

console.log("[Painel IDS Saúde] Módulos da extensão carregados com sucesso.");

// 1. Inicia a captura passiva da unidade selecionada na tela de login
idsAdapter.initLoginCapture();

// 2. Aguarda a montagem do painel após o login e inicializa o core
idsAdapter.waitForPanel(async () => {
    const logoSistema = typeof chrome !== "undefined" && chrome.runtime?.getURL
        ? chrome.runtime.getURL("assets/images/logo-ids.png")
        : "assets/images/logo-ids.png";

    await panelEngine.init({
        systemName: "IDS Saúde",
        logoSistema: logoSistema,
        defaultUnitTitle: "UNIDADE BÁSICA DE SAÚDE",
        enableAudio: false,
        adapter: idsAdapter
    });
});
