/**
 * Lógica del Componente vistaEstadoArticulo
 * Gestión simple de estados y persistencia en LocalStorage
 */

// Datos de prueba iniciales
const INITIAL_DATA = [
    {
        id: "ART-2026-001",
        title: "Estudio Térmico de Materiales Compuestos",
        author: "Dr. Roberto Gómez",
        status: "Enviado",
        reviewers: [],
        lastUpdate: "2026-02-14"
    },
    {
        id: "ART-2026-002",
        title: "Automatización Industrial con IoT y 5G",
        author: "Dra. Laura Torres",
        status: "Asignado",
        reviewers: ["Ing. Marcos Ruiz"],
        lastUpdate: "2026-02-15"
    },
    {
        id: "ART-2026-003",
        title: "Análisis de Fallas en Puentes de Acero",
        author: "Ing. Carlos Mendoza",
        status: "En revisión",
        reviewers: ["Dra. Sofía Paz", "Dr. Juan Silva"],
        lastUpdate: "2026-02-10"
    },
    {
        id: "ART-2026-004",
        title: "Energías Renovables en Zonas Rurales",
        author: "MSc. Elena Rivas",
        status: "Comentarios disponibles",
        reviewers: ["Comité Técnico"],
        lastUpdate: "2026-02-16"
    }
];

class ArticleManager {
    constructor() {
        this.articles = this.loadArticles();
        this.init();
    }

    loadArticles() {
        const data = localStorage.getItem('pwa_articles');
        return data ? JSON.parse(data) : JSON.parse(JSON.stringify(INITIAL_DATA));
    }

    saveArticles() {
        localStorage.setItem('pwa_articles', JSON.stringify(this.articles));
        this.render();
    }

    resetData() {
        this.articles = JSON.parse(JSON.stringify(INITIAL_DATA));
        this.saveArticles();
    }

    updateStatus(id, newStatus) {
        const article = this.articles.find(a => a.id === id);
        if (article) {
            article.status = newStatus;
            article.lastUpdate = new Date().toISOString().split('T')[0];
            this.saveArticles();
        }
    }

    getStatusClass(status) {
        switch(status.toLowerCase()) {
            case 'enviado': return 'enviado';
            case 'asignado': return 'asignado';
            case 'en revisión': return 'revision';
            case 'comentarios disponibles': return 'completado';
            default: return '';
        }
    }

    render() {
        const container = document.getElementById('articleList');
        if (!container) return;

        if (this.articles.length === 0) {
            container.innerHTML = '<p>No hay artículos registrados.</p>';
            return;
        }

        container.innerHTML = this.articles.map(art => `
            <div class="article-card card-${this.getStatusClass(art.status)}">
                <div class="card-header">
                    <span class="article-id">${art.id}</span>
                    <span class="status-badge badge-${this.getStatusClass(art.status)}">${art.status}</span>
                </div>
                <h3 class="article-title">${art.title}</h3>
                <div class="article-info">
                    <p><strong>Autor:</strong> ${art.author}</p>
                    <p><strong>Revisores:</strong> ${art.reviewers.length > 0 ? art.reviewers.join(', ') : '<em>Pendiente de asignar</em>'}</p>
                    <p><small>Última actualización: ${art.lastUpdate}</small></p>
                </div>
                <div class="article-actions">
                    ${art.status === 'Enviado' ? `<button class="btn-small" onclick="app.updateStatus('${art.id}', 'Asignado')">Asignar</button>` : ''}
                    ${art.status === 'Asignado' ? `<button class="btn-small" onclick="app.updateStatus('${art.id}', 'En revisión')">Iniciar Revisión</button>` : ''}
                    ${art.status === 'En revisión' ? `<button class="btn-small" onclick="app.updateStatus('${art.id}', 'Comentarios disponibles')">Finalizar</button>` : ''}
                </div>
            </div>
        `).join('');
    }

    init() {
        const setup = () => {
            this.render();
            document.getElementById('resetData').addEventListener('click', () => this.resetData());
            
            // Lógica simple para cerrar modal
            document.getElementById('closeModal')?.addEventListener('click', () => {
                document.getElementById('modal').classList.add('hidden');
            });

            // Registrar Service Worker para PWA
            if ('serviceWorker' in navigator) {
                navigator.serviceWorker.register('./sw.js')
                    .then(() => console.log('Service Worker registrado correctamente'))
                    .catch(err => console.error('Error al registrar Service Worker:', err));
            }
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setup);
        } else {
            setup();
        }
    }
}

// Instanciar la aplicación
const app = new ArticleManager();
