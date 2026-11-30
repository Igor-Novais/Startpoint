// Service worker do Startpoint (PWA)
// Guarda as telas no celular: abrem mais rápido e aparecem mesmo sem internet.
// Os dados da API nunca ficam guardados: sempre vêm do servidor.

const CACHE = 'startpoint-v1';

const ARQUIVOS = [
    'admin.html',
    'admin_cursos.html',
    'admin_vagas.html',
    'cadastrar_vaga.html',
    'criar_conta.html',
    'cursos.html',
    'diagnostico-1.html',
    'diagnostico-2.html',
    'diagnostico-3.html',
    'diagnostico-4.html',
    'empresa.html',
    'esqueci_senha.html',
    'inicio.html',
    'login.html',
    'perfil.html',
    'trilha.html',
    'vagas.html',
    'assets/css/cadastrar_vaga.css',
    'assets/css/cadastro.css',
    'assets/css/comum.css',
    'assets/css/cursos.css',
    'assets/css/diagnostico.css',
    'assets/css/esqueci_senha.css',
    'assets/css/gestao.css',
    'assets/css/inicio.css',
    'assets/css/login-1.css',
    'assets/css/painel.css',
    'assets/css/perfil.css',
    'assets/css/trilha.css',
    'assets/css/vagas.css',
    'assets/js/admin.js',
    'assets/js/api.js',
    'assets/js/cadastrar-vaga.js',
    'assets/js/cadastro.js',
    'assets/js/comum.js',
    'assets/js/cursos.js',
    'assets/js/diagnostico.js',
    'assets/js/empresa.js',
    'assets/js/esqueci-senha.js',
    'assets/js/inicio.js',
    'assets/js/login.js',
    'assets/js/modelos.js',
    'assets/js/perfil.js',
    'assets/js/trilha.js',
    'assets/js/vagas.js',
    'assets/img/icone-192.png',
    'assets/img/icone-512.png',
    'manifest.json'
];

// [1] instalação: guarda as telas, estilos e scripts
self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ARQUIVOS)));
    self.skipWaiting();
});

// [2] ativação: apaga as versões antigas do cache
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then(nomes => Promise.all(
            nomes.filter(nome => nome !== CACHE).map(nome => caches.delete(nome))
        ))
    );
    self.clients.claim();
});

// [3] cada pedido: tenta a internet primeiro e, se não der, usa o que está guardado
self.addEventListener('fetch', (e) => {
    const url = new URL(e.request.url);

    // pedidos para a API e de outros sites não passam pelo cache
    if (e.request.method !== 'GET' || url.pathname.startsWith('/api/') || url.origin !== self.location.origin) {
        return;
    }

    e.respondWith(
        fetch(e.request)
            .then(resposta => {
                const copia = resposta.clone();
                caches.open(CACHE).then(cache => cache.put(e.request, copia));
                return resposta;
            })
            .catch(() => caches.match(e.request))
    );
});
