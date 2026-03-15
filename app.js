/* ========================================
   ENAYAR PORTFOLIO — app.js
   ======================================== */

const output = document.getElementById('term-output');
const input = document.getElementById('term-input');
const cmdLabel = document.getElementById('current-cmd');
const timeEl = document.getElementById('term-time');

// ── Live clock ──────────────────────────────
function updateClock() {
    const now = new Date();
    timeEl.textContent = now.toLocaleTimeString('fr-FR');
}
setInterval(updateClock, 1000);
updateClock();

// ── Print helpers ───────────────────────────
let printDelay = 0;

function line(html, cls = '') {
    printDelay += 30;
    setTimeout(() => {
        const el = document.createElement('div');
        el.className = 't-line ' + cls;
        el.innerHTML = html;
        output.appendChild(el);
        output.scrollTop = output.scrollHeight;
    }, printDelay);
}

function blank() { line('&nbsp;', 't-blank'); }

function divider() {
    printDelay += 30;
    setTimeout(() => {
        const hr = document.createElement('hr');
        hr.className = 't-divider';
        output.appendChild(hr);
    }, printDelay);
}

function section(text) {
    line(`<div class="t-section">── ${text} ──</div>`);
}

function row(key, val, valClass = '') {
    line(`<div class="t-row"><span class="t-col-key">${key}</span><span class="t-col-val ${valClass}">${val}</span></div>`);
}

function tag(text, type = 'red') {
    return `<span class="tag tag-${type}">${text}</span>`;
}

function resetDelay() { printDelay = 0; }

// ── Command definitions ─────────────────────
const COMMANDS = {

    whoami() {
        section('IDENTITÉ');
        row('ALIAS', 'RAYANE', 'red');
        row('RÔLE', 'Apprenti Red Team', 'orange');
        row('FOCUS', 'Pentest / CTF', '');
        row('LANGUE', 'FR / EN', '');
        blank();
        line('"L\'anonymat est ma meilleure défense."', 't-muted');
    },

    skills() {
        section('COMPÉTENCES');
        blank();
        line('OFFENSIF', 't-section');
        line(tag('Reconnaissance') + tag('Enumeration') + tag('Exploitation') + tag('Post-Exploitation'));
        blank();
        line('OUTILS', 't-section');
        line(tag('Nmap', 'orange') + tag('Metasploit', 'orange') + tag('Burp Suite', 'orange') + tag('Hydra', 'orange') + tag('Nikto', 'orange'));
        blank();
        line('LANGAGES', 't-section');
        line(tag('Python', 'green') + tag('Bash', 'green') + tag('PowerShell', 'green'));
        blank();
        line('PLATEFORMES', 't-section');
        line(tag('HackTheBox', 'red') + tag('TryHackMe', 'red'));
    },

    setup() {
        section('SETUP');
        row('OS HOST', 'Windows 11');
        row('OS VM', 'Kali Linux (VMware)');
        row('IDE', 'VS Code');
        row('TERMINAL', 'Konsole / Bash');
        row('BROWSER', 'Firefox (hardened)');
        row('VPN', 'Actif en permanence', 'green');
        blank();
        line('// Virtualisation pour isoler les activités offensives.', 't-muted');
    },

    tools() {
        section('ARSENAL');
        blank();
        line('RÉSEAU', 't-section');
        row('nmap', 'Scanner de ports & services');
        row('wireshark', 'Analyse de trafic réseau');
        row('netcat', 'Connexions raw TCP/UDP');
        blank();
        line('WEB', 't-section');
        row('burpsuite', 'Interception HTTP / HTTPS');
        row('nikto', 'Scanner de vulnérabilités web');
        row('gobuster', 'Brute-force de répertoires');
        blank();
        line('EXPLOITATION', 't-section');
        row('metasploit', 'Framework d\'exploitation');
        row('hydra', 'Brute-force credentials');
        row('sqlmap', 'Injection SQL automatisée');
        blank();
        line('SCRIPTS PERSO', 't-section');
        row('scanner.py', 'Port scanner Python custom', 'orange');
        row('brute.py', 'Script BF credentials', 'orange');
    },

    contact() {
        section('CONTACT');
        blank();
        row('Discord', 'Enayar.r', 'orange');
        row('Twitter', '@rayanewwq', 'orange');
        row('Spotify', 'Enayar.w', 'green');
        row('GitHub', 'En construction');
        blank();
        line('// DM ouvert sur Discord pour toute collaboration.', 't-muted');
    },

    help() {
        section('AIDE');
        blank();
        row('[01] whoami', 'Profil & identité');
        row('[02] skills', 'Compétences techniques');
        row('[03] setup', 'Configuration matérielle');
        row('[04] tools', 'Outils utilisés');
        row('[05] contact', 'Me contacter');
        row('[--] clear', 'Vider le terminal');
        blank();
        line('// Tape une commande ou clique dans le menu de gauche.', 't-muted');
    },

    clear() {
        output.innerHTML = '';
        resetDelay();
        boot();
    }
};

// ── Execute ─────────────────────────────────
function exec(cmd) {
    const key = cmd.toLowerCase().trim();

    // Remap numeric shortcuts
    const shortcuts = { '01': 'whoami', '02': 'skills', '03': 'setup', '04': 'tools', '05': 'contact', '20': 'help', '21': 'clear' };
    const resolved = shortcuts[key] || key;

    resetDelay();
    line(`root@Rayane:~# ${cmd}`, 't-cmd');

    if (COMMANDS[resolved]) {
        cmdLabel.textContent = resolved;
        // Highlight active button
        document.querySelectorAll('.cmd-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.cmd === resolved);
        });
        COMMANDS[resolved]();
    } else {
        line(`bash: <span class="t-red">${cmd}</span>: commande introuvable. Tape <span class="t-orange">help</span> pour la liste.`);
    }
}

// ── Keyboard ────────────────────────────────
const history = [];
let histIdx = -1;

input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        const val = input.value.trim();
        if (val) {
            history.push(val);
            histIdx = history.length;
            exec(val);
        }
        input.value = '';
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (histIdx > 0) input.value = history[--histIdx];
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (histIdx < history.length - 1) input.value = history[++histIdx];
        else {
            histIdx = history.length;
            input.value = '';
        }
    }
});

// Keep focus
document.addEventListener('click', e => {
    if (!e.target.closest('button') && !e.target.closest('a') && !e.target.closest('iframe'))
        input.focus();
});

// Sidebar buttons
document.querySelectorAll('.cmd-btn').forEach(btn => {
    btn.addEventListener('click', () => exec(btn.dataset.cmd));
});

// ── Boot sequence ───────────────────────────
function boot() {
    line('Initializing Enayar_OS...', 't-muted');
    line('Loading identity modules... <span class="t-green">OK</span>');
    line('Social uplinks... <span class="t-green">CONNECTED</span>');
    line('Audio module... <span class="t-green">ACTIVE</span>');
    blank();
    line('Tape <span class="t-orange">help</span> pour voir les commandes disponibles.', 't-muted');
    divider();
    // Auto-run whoami on boot
    setTimeout(() => {
        resetDelay();
        exec('whoami');
        input.focus();
    }, 600);
}

boot();