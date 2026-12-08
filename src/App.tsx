import { useEffect, useState } from 'react';
import { useStore } from './store/useStore';
import { useSession } from './store/useSession';
import { ACCUEIL } from './data/comptes';
import type { Compte, Role } from './data/comptes';
import Connexion from './pages/Connexion';
import Presentation from './pages/Presentation';
import Mairie from './pages/Mairie';
import Structures from './pages/Structures';
import Jeux from './pages/Jeux';
import TableauDeBord from './pages/TableauDeBord';
import ListeEnfants from './components/ListeEnfants';
import LogoEnfant from './components/LogoEnfant';
import Picto from './components/Picto';

/*
  Trois espaces, chacun avec ses chemins :
  - Administration : /admin, /admin/enfants, /admin/prescolaire, /admin/structures
  - Mairie         : /mairie, /mairie/enregistrer, /mairie/enfants, /mairie/prescolaire
  - Structure      : /structure, /structure/jeux (crèche, école préscolaire ou centre social)
  Sans connexion   : /connexion
*/

/** Chemins autorisés pour un compte */
function cheminsAutorises(c: Compte): string[] {
  if (c.role === 'admin') return ['/admin', '/admin/enfants', '/admin/prescolaire', '/admin/structures'];
  if (c.role === 'mairie') return ['/mairie', '/mairie/enregistrer', '/mairie/enfants', '/mairie/prescolaire'];
  return ['/structure', '/structure/jeux'];
}

const cheminActuel = () => window.location.pathname.replace(/\/+$/, '') || '/';

export default function App() {
  const store = useStore();
  const { compte, connecter, deconnecter } = useSession();
  const [chemin, setChemin] = useState(cheminActuel);

  const aller = (c: string, remplacer = false) => {
    if (c !== window.location.pathname) window.history[remplacer ? 'replaceState' : 'pushState'](null, '', c);
    setChemin(c);
    window.scrollTo(0, 0);
  };

  // Boutons Précédent / Suivant du navigateur
  useEffect(() => {
    const f = () => setChemin(cheminActuel());
    window.addEventListener('popstate', f);
    return () => window.removeEventListener('popstate', f);
  }, []);

  // Espace visé par l'adresse : /admin…, /mairie…, /structure…
  const roleChemin: Role | undefined = (['admin', 'mairie', 'structure'] as Role[]).find((r) => chemin === ACCUEIL[r] || chemin.startsWith(ACCUEIL[r] + '/'));
  const pageConnexion = chemin === '/connexion' || chemin.endsWith('/connexion');

  // Garde :
  // - pas connecté → page de connexion de l'espace visé (ou choix de l'espace) ;
  // - connecté sur une page de connexion de son espace → accueil de son espace ;
  // - connecté sur un chemin d'un autre espace → page de connexion de cet espace.
  let cible: string;
  // « / » : page de présentation du projet, ouverte à tous
  if (chemin === '/') cible = '/';
  else if (!compte || (roleChemin && roleChemin !== compte.role)) cible = roleChemin ? `${ACCUEIL[roleChemin]}/connexion` : '/connexion';
  else if (pageConnexion || !cheminsAutorises(compte).includes(chemin)) cible = ACCUEIL[compte.role];
  else cible = chemin;
  useEffect(() => {
    if (cible !== chemin) aller(cible, true);
  });

  if (cible === '/') {
    return <Presentation store={store} onEntrer={() => aller(compte ? ACCUEIL[compte.role] : '/connexion')} connecte={!!compte} />;
  }
  if (cible.endsWith('/connexion')) {
    const roleConnexion = cible === '/connexion' ? undefined : roleChemin;
    return (
      <div className="app app-connexion">
        <Connexion key={roleConnexion ?? 'choix'} role={roleConnexion}
          onChoisirEspace={(r) => aller(`${ACCUEIL[r]}/connexion`)}
          onRetour={() => aller('/connexion')}
          onAccueil={() => aller('/')}
          onConnecter={(id, mdp) => {
            // On n'accepte que les comptes de l'espace de cette page
            const c = connecter(id, mdp, roleConnexion);
            if (!c) return null;
            aller(ACCUEIL[c.role]);
            return c;
          }} />
      </div>
    );
  }
  if (!compte) return null;

  const base = compte.role === 'admin' ? '/admin' : '/mairie';

  // Menu de l'espace : chemin, libellé, pictogramme
  const MENU: Record<Role, { chemin: string; libelle: string; picto: string }[]> = {
    admin: [
      { chemin: '/admin', libelle: 'Aperçu', picto: 'maison' },
      { chemin: '/admin/enfants', libelle: 'Enfants', picto: 'groupe' },
      { chemin: '/admin/prescolaire', libelle: 'Préscolaire', picto: 'livre' },
      { chemin: '/admin/structures', libelle: 'Structures', picto: 'cubes' },
    ],
    mairie: [
      { chemin: '/mairie', libelle: 'Aperçu', picto: 'maison' },
      { chemin: '/mairie/enregistrer', libelle: 'Enregistrer', picto: 'crayon' },
      { chemin: '/mairie/enfants', libelle: 'Enfants', picto: 'groupe' },
      { chemin: '/mairie/prescolaire', libelle: 'Préscolaire', picto: 'livre' },
    ],
    structure: [
      { chemin: '/structure', libelle: 'Familles', picto: 'groupe' },
      { chemin: '/structure/jeux', libelle: 'Jeux', picto: 'des' },
    ],
  };
  const menu = MENU[compte.role];
  const pageActive = menu.find((m) => m.chemin === cible);
  const ESPACE: Record<Role, string> = { admin: 'Administration', mairie: 'Mairie', structure: 'Structure' };
  const initiales = compte.nom.split(/\s+/).filter((m) => m.length > 2).slice(0, 2).map((m) => m[0].toUpperCase()).join('');
  const deconnexion = () => { const r = compte.role; deconnecter(); aller(`${ACCUEIL[r]}/connexion`); };

  return (
    <div className="shell">
      {/* Barre latérale (en bas de l'écran sur mobile) */}
      <aside className="sb non-imprime">
        <button className="sb-marque" onClick={() => aller('/')} title="Page de présentation">
          <LogoEnfant taille={36} />
          <span><strong>Un enfant,</strong><small>un parcours d'éveil</small></span>
        </button>
        <p className="sb-section">{ESPACE[compte.role]}</p>
        <nav className="sb-nav" aria-label="Menu">
          {menu.map((m) => (
            <button key={m.chemin} className={m.chemin === cible ? 'actif' : ''} aria-current={m.chemin === cible ? 'page' : undefined} onClick={() => aller(m.chemin)}>
              <Picto nom={m.picto} taille={20} /><span>{m.libelle}</span>
            </button>
          ))}
        </nav>
        <div className="sb-compte">
          <span className="sb-avatar" aria-hidden="true">{initiales || '•'}</span>
          <span className="sb-nom"><strong>{compte.nom}</strong><small>{ESPACE[compte.role]}</small></span>
          <button className="sb-deco" onClick={deconnexion} title="Se déconnecter" aria-label="Se déconnecter">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10" /></svg>
          </button>
        </div>
      </aside>

      <div className="shell-corps">
        {/* Barre du haut : fil d'Ariane et titre de la page */}
        <header className="tb non-imprime">
          <div>
            <p className="tb-fil">{compte.nom}<span>›</span>{pageActive?.libelle ?? ''}</p>
            <h1 className="tb-titre">{pageActive?.libelle ?? ''}</h1>
          </div>
          <div className="tb-droite">
            <span className="tb-date">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            {compte.role === 'mairie' && cible !== '/mairie/enregistrer' && (
              <button className="tb-action" onClick={() => aller('/mairie/enregistrer')}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                Enregistrer un enfant
              </button>
            )}
            <button className="tb-deco-mobile" onClick={deconnexion} aria-label="Se déconnecter">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10" /></svg>
            </button>
          </div>
        </header>

      <main className="shell-contenu">
        {/* Administration : tout voir, sans enregistrer */}
        {cible === '/admin' && (
          <TableauDeBord store={store} peutInviter onStructures={() => aller('/admin/structures')}
            onEnfants={(p) => aller(p ? '/admin/prescolaire' : '/admin/enfants')} />
        )}
        {cible === '/admin/structures' && <Structures store={store} />}

        {/* Mairie : sa ville seulement */}
        {cible === '/mairie' && (
          <TableauDeBord store={store} villeFixe={compte.localiteId} onEnregistrer={() => aller('/mairie/enregistrer')}
            onEnfants={(p) => aller(p ? '/mairie/prescolaire' : '/mairie/enfants')} />
        )}
        {cible === '/mairie/enregistrer' && <Mairie store={store} villeFixe={compte.localiteId} onTermine={() => aller('/mairie')} />}

        {/* Listes d'enfants (admin : tout ; mairie : sa ville) */}
        {(cible === `${base}/enfants` || cible === `${base}/prescolaire`) && (
          <div className="page">
            <ListeEnfants key={cible} store={store} prescolaire={cible.endsWith('prescolaire')}
              villeFixe={compte.role === 'mairie' ? compte.localiteId : undefined} />
          </div>
        )}

        {/* Structure : sa zone seulement */}
        {cible === '/structure' && <Structures store={store} structureFixe={compte.structureId} />}
        {cible === '/structure/jeux' && <Jeux store={store} />}
      </main>
      </div>
    </div>
  );
}
