import { useState } from 'react';
import type { Store } from '../store/useStore';
import type { TrancheId } from '../types';
import { TRANCHES, libelleTranche } from '../utils/age';
import IllustrationAge from './IllustrationAge';
import CarteReperes from './CarteReperes';

/** Le thème de chaque âge, en quelques mots */
const THEMES: Record<TrancheId, string> = {
  0: 'Les sens',
  1: 'Les objets',
  2: 'Les premiers mots',
  3: 'Compter, assembler',
  4: "Vers l'école",
};

/** Section « Chaque âge, ses besoins, ses jeux » de la page publique */
export default function JeuxPublics({ store: _store }: { store: Store }) {
  const [tranche, setTranche] = useState<TrancheId>(0);

  return (
    <section className="vt-section vt-jeux-publics vt-bande" id="jeux">
      <div className="vt-jeux-entete">
        <div>
          <span className="vt-surtitre">À la maison</span>
          <h2>Chaque âge, ses besoins, ses jeux</h2>
          <p>Choisissez l'âge de votre enfant.</p>
        </div>
      </div>

      {/* Onglets par tranche d'âge */}
      <div className="vt-ages" role="tablist" aria-label="Âge de l'enfant">
        {TRANCHES.map((t) => (
          <button key={t} role="tab" id={`onglet-age-${t}`} aria-selected={tranche === t} aria-controls="jeux-age"
            className={`vt-age-onglet ${tranche === t ? 'actif' : ''}`} onClick={() => setTranche(t)}>
            <span className="vt-age-image"><IllustrationAge tranche={t} taille={88} /></span>
            <strong>{libelleTranche(t)}</strong>
            <small>{THEMES[t]}</small>
          </button>
        ))}
      </div>

      <div className="vt-jeux-panneau" id="jeux-age" role="tabpanel" aria-labelledby={`onglet-age-${tranche}`}>
        <CarteReperes key={tranche} tranche={tranche} />
      </div>
    </section>
  );
}
