// Sustituye a la antigua API Express + Postgres (sos-racisme-api.herokuapp.com),
// que dejó de existir al cerrar el plan gratuito de Heroku.
// El contenido sale de src/data/content.json, generado a partir de dataBase/dbForms.sql,
// y reproduce las mismas rutas y formas de respuesta que la API original.
import content from '../../data/content.json';

const INFO_TABLES = ['info_reports', 'info_other_publications', 'info_memories', 'info_real_stories'];
const SEARCH_TABLES = [
  'news', 'multimedia', 'info_reports', 'info_other_publications', 'info_memories', 'info_real_stories',
  'child_migration_articles', 'child_migration_news', 'racial_profiling_news', 'racial_profiling_stories',
  'racial_hatred_news', 'racial_hatred_stories', 'this_is_racism_actions', 'this_is_racism_reflexions',
  'this_is_racism_videos',
];

const clone = (value) => JSON.parse(JSON.stringify(value));
const rows = (table) => content[table] || [];

export function staticGet(url) {
  const [path, query = ''] = url.split('?');
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent);

  // /search/:keyword  -> [[...coincidencias tabla 1], [...tabla 2], ...]
  if (parts[0] === 'search') {
    const keyword = (parts.slice(1).join('/') || '').toLowerCase();
    if (!keyword) return [];
    return clone(
      SEARCH_TABLES.map((t) =>
        rows(t).filter((r) =>
          `${r.headline || ''} ${r.paragraph || ''}`.toLowerCase().includes(keyword)
        )
      ).filter((found) => found.length > 0)
    );
  }

  // /information/info -> las 3 últimas de cada tipo de publicación
  if (parts[0] === 'information' && parts[1] === 'info') {
    return clone(INFO_TABLES.map((t) => rows(t).slice(0, 3)));
  }

  // /information|campaigns|forms/:table/:amount  y  /:section/:table?id=N
  const table = parts[1];
  if (!content[table]) return [];
  const id = new URLSearchParams(query).get('id');
  if (id) return clone(rows(table).filter((r) => String(r.id) === id));
  const amount = parseInt(parts[2], 10);
  return clone(Number.isFinite(amount) && amount > 0 ? rows(table).slice(0, amount) : rows(table));
}

// Los formularios no envían nada: es una demo pública. Se avisa con un toast global.
export function demoSubmit(formName) {
  window.dispatchEvent(new CustomEvent('demo-form-submit', { detail: { formName } }));
  return Promise.resolve({ ok: true, demo: true });
}
