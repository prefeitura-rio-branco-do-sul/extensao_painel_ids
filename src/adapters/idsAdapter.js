// =============================================================
// Adaptador do Sistema IDS Saúde (UniGUI / ExtJS)
// =============================================================

import { isValidPatientName, isValidLocation } from "../../core/src/utils/validation.js";
import { parseDestination } from "../../core/src/utils/formatters.js";

const RECENT_CALL_PAIRS = [
    { nameId: "O249_id", locId: "O251_id", minutesAgo: 2 },
    { nameId: "O265_id", locId: "O269_id", minutesAgo: 5 },
    { nameId: "O281_id", locId: "O285_id", minutesAgo: 8 }
];

export const idsAdapter = {
    name: "IDS Saúde Adapter",

    initLoginCapture() {
        const recordUnit = (val) => {
            if (!val || typeof val !== "string") return;
            const clean = val.trim();
            if (clean && !clean.toLowerCase().includes("filtro")) {
                try {
                    sessionStorage.setItem("rbs_selected_unit", clean);
                    console.log(`[Painel IDS] Unidade capturada no login: "${clean}"`);
                } catch (e) {}
            }
        };

        // Escuta passiva de alteração no campo de pesquisa/unidade
        document.addEventListener("change", (e) => {
            if (e.target && e.target.id && e.target.id.includes("O3F") && e.target.value) {
                recordUnit(e.target.value);
            }
        }, true);

        // Escuta passiva de seleção no dropdown ExtJS
        document.addEventListener("click", (e) => {
            const item = e.target.closest && e.target.closest(".x-boundlist-item");
            if (item && item.textContent) {
                recordUnit(item.textContent);
            }
        }, true);
    },

    waitForPanel(onPanelReady) {
        let ready = false;
        const checkState = () => {
            if (ready) return;
            // Se #O95_id existir, o login já ocorreu e o painel principal foi montado pelo UniGUI
            if (document.getElementById("O95_id") !== null) {
                ready = true;
                if (safetyTimer) window.clearInterval(safetyTimer);
                onPanelReady();
            }
        };

        checkState();

        const targetNode = document.body || document.documentElement;
        if (targetNode) {
            const observer = new MutationObserver(() => checkState());
            observer.observe(targetNode, { childList: true, subtree: true });
        }

        const safetyTimer = window.setInterval(checkState, 500);
    },

    init(engine) {
        console.log("[Painel IDS] Inicializando observador e sincronizador de chamadas UniGUI...");

        // 1. Remove máscaras pendentes do UniGUI
        try {
            document.querySelectorAll(".x-mask, .x-mask-msg").forEach((mask) => {
                mask.style.display = "none";
            });
        } catch (e) {}

        // 2. Define o Título da Unidade
        const savedUnit = sessionStorage.getItem("rbs_selected_unit");
        const urlUnit = new URLSearchParams(window.location.search).get("unidade");
        const activeUnit = savedUnit || urlUnit;

        if (activeUnit) {
            const formatted = activeUnit.toUpperCase().split(" - ")[1] || activeUnit.toUpperCase();
            engine.setUnitTitle(formatted);
        } else {
            engine.setUnitTitle("UNIDADE BÁSICA DE SAÚDE");
        }

        // 3. Extrai chamadas iniciais do rodapé do IDS
        let lastCalledName = "";
        let lastCall1Text = "";

        const initialCallingEl = document.getElementById("O113_id");
        if (initialCallingEl) {
            lastCalledName = initialCallingEl.textContent.trim();
        }

        const initialCall1El = document.getElementById("O249_id");
        if (initialCall1El) {
            const initialCall1Name = initialCall1El.textContent.trim();
            if (isValidPatientName(initialCall1Name)) {
                lastCall1Text = initialCall1Name;
            }
        }

        const populateInitialCalls = () => {
            const calls = [];
            RECENT_CALL_PAIRS.forEach((pair) => {
                const nameEl = document.getElementById(pair.nameId);
                const locEl = document.getElementById(pair.locId);
                const name = nameEl ? nameEl.textContent.trim() : "";
                const rawLoc = locEl ? locEl.textContent.trim() : "";

                if (isValidPatientName(name)) {
                    const parsed = parseDestination(rawLoc);
                    const location = isValidLocation(parsed.location) ? parsed.location : "CONSULTÓRIO";
                    const calledAt = Date.now() - pair.minutesAgo * 60000;
                    calls.push({
                        name,
                        location,
                        calledAt,
                        timeStr: parsed.timeStr
                    });
                }
            });

            if (calls.length > 0) {
                engine.setInitialCalls(calls);
            }
        };

        populateInitialCalls();

        // 4. Sincronização e detecção contínua com o DOM do IDS UniGUI
        const syncWithIdsDom = () => {
            // A. Aba de chamada em destaque (#OF3_id)
            const callingTab = document.getElementById("OF3_id");
            const callingNameEl = document.getElementById("O113_id");
            const callingLocEl = document.getElementById("O137_id");
            const callingTicketEl = document.getElementById("O117_id");

            const isCallingTabVisible =
                callingTab &&
                !callingTab.classList.contains("x-hidden-offsets") &&
                callingTab.getAttribute("aria-hidden") !== "true" &&
                callingTab.style.display !== "none" &&
                callingTab.style.visibility !== "hidden";

            const currentName = callingNameEl ? callingNameEl.textContent.trim() : "";

            if (isValidPatientName(currentName)) {
                if ((isCallingTabVisible || currentName !== lastCalledName) && currentName !== lastCalledName) {
                    lastCalledName = currentName;
                    const rawLoc = callingLocEl ? callingLocEl.textContent.trim() : "";
                    const parsed = parseDestination(rawLoc);
                    const loc = isValidLocation(parsed.location) ? parsed.location : "CONSULTÓRIO";
                    const ticket = callingTicketEl ? callingTicketEl.textContent.trim() : "";
                    engine.announceCall({ name: currentName, location: loc, ticket });
                }
            } else if (currentName) {
                lastCalledName = currentName;
            }

            // B. Sincroniza lista de últimas chamadas do rodapé
            const call1NameEl = document.getElementById("O249_id");
            const call1Name = call1NameEl ? call1NameEl.textContent.trim() : "";

            if (isValidPatientName(call1Name) && call1Name !== lastCall1Text) {
                lastCall1Text = call1Name;
                populateInitialCalls();
            }
        };

        // Observa mutações no documento
        const panelObserver = new MutationObserver(() => syncWithIdsDom());
        panelObserver.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["class", "style", "aria-hidden", "aria-expanded"]
        });

        window.setInterval(syncWithIdsDom, 1000);
    }
};
