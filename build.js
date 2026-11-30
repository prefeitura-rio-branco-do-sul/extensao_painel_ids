// =============================================================
// Build script para gerar dist/bundle.js (para testes locais offline)
// Uso: node build.js
// =============================================================

const fs = require('fs');
const path = require('path');

function build() {
    const rootDir = __dirname;
    console.log('[Build IDS] Gerando bundle a partir de core/ e src/...');

    // 1. Lê o template desacoplado panel.html (suporta core/ ou raiz)
    let templatePath = path.join(rootDir, 'core', 'templates', 'panel.html');
    if (!fs.existsSync(templatePath)) {
        templatePath = path.join(rootDir, 'templates', 'panel.html');
    }

    const templateContent = fs.readFileSync(templatePath, 'utf8');
    const templateInjection = `\n// --- Inlined templates/panel.html ---\nwindow.__RBS_PANEL_TEMPLATE__ = ${JSON.stringify(templateContent)};\n`;

    // 2. Arquivos fonte em ordem de dependência
    const coreDir = fs.existsSync(path.join(rootDir, 'core')) ? path.join(rootDir, 'core') : rootDir;

    const files = [
        path.join(coreDir, 'src', 'config', 'constants.js'),
        path.join(coreDir, 'src', 'utils', 'formatters.js'),
        path.join(coreDir, 'src', 'utils', 'validation.js'),
        path.join(coreDir, 'src', 'utils', 'dom.js'),
        path.join(coreDir, 'src', 'services', 'rssService.js'),
        path.join(coreDir, 'src', 'components', 'clock.js'),
        path.join(coreDir, 'src', 'components', 'carousel.js'),
        path.join(coreDir, 'src', 'components', 'calls.js'),
        path.join(coreDir, 'src', 'components', 'audio.js'),
        path.join(coreDir, 'src', 'core', 'panelEngine.js'),
        path.join(rootDir, 'src', 'adapters', 'idsAdapter.js'),
        path.join(rootDir, 'src', 'main.js')
    ];

    let combined = templateInjection;
    files.forEach(file => {
        if (!fs.existsSync(file)) {
            throw new Error(`Arquivo não encontrado para build: ${file}`);
        }
        let code = fs.readFileSync(file, 'utf8');
        // Remove import statements
        code = code.replace(/import\s+[^;]+;\r?\n/g, '');
        // Remove export keywords
        code = code.replace(/export\s+(const|let|var|function|async function|class)\s+/g, '$1 ');
        code = code.replace(/export\s+default\s+/g, '');
        combined += `\n// --- ${path.relative(rootDir, file).replace(/\\/g, '/')} ---\n` + code;
    });

    const bundle = `// =============================================================
// Extensão Painel IDS Saúde - Rio Branco do Sul
// Bundle standalone gerado automaticamente a partir de core/ e src/
// =============================================================
(() => {
${combined}
})();
`;

    const distDir = path.join(rootDir, 'dist');
    if (!fs.existsSync(distDir)) {
        fs.mkdirSync(distDir, { recursive: true });
    }

    const outPath = path.join(distDir, 'bundle.js');
    fs.writeFileSync(outPath, bundle, 'utf8');
    console.log(`[Build IDS] Sucesso! ${outPath} (${bundle.length} bytes)`);
}

build();
