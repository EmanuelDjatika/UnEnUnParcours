import type { CSSProperties } from 'react';
import type { TrancheId } from '../types';
import { libelleTranche } from '../utils/age';
import IllustrationAge from './IllustrationAge';
import Picto from './Picto';
import { GESTES, STIMULATION } from '../data/reperes';

/**
 * Carte d'un âge : parties et fonctions cérébrales à stimuler,
 * et trois gestes du quotidien.
 */
export default function CarteReperes({ tranche }: { tranche: TrancheId }) {
  return (
    <div className="rp">
      <header className="rp-tete">
        <IllustrationAge tranche={tranche} taille={76} />
        <div className="rp-tete-texte">
          <span className="rp-surtitre">De {libelleTranche(tranche).replace('-', ' à ')}</span>
          <h3>Ce qu'il faut stimuler chez votre enfant</h3>
        </div>
      </header>

      {/* Parties et fonctions cérébrales à stimuler */}
      <section className="rp-stimulation" aria-label="Parties et fonctions cérébrales à stimuler">
        <span className="rp-stimulation-titre"><Picto nom="etoile" taille={18} />Parties et fonctions cérébrales à stimuler</span>
        <ul className="rp-stimulation-liste">
          {STIMULATION[tranche].map((s) => (
            <li key={s.titre} className="rp-stim-carte" style={{ '--c': s.couleur, '--f': s.fond } as CSSProperties}>
              <span className="rp-stim-icone" aria-hidden="true"><Picto nom={s.picto} taille={26} /></span>
              <div className="rp-stim-texte">
                <strong>{s.titre}</strong>
                <span>{s.detail}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Au quotidien */}
      <section className="rp-section">
        <h4 className="rp-titre-section"><Picto nom="soleil" taille={18} />Chaque jour, sans matériel</h4>
        <ul className="rp-gestes">
          {GESTES[tranche].map((g) => (
            <li key={g.texte}><span className="rp-geste-icone"><Picto nom={g.picto} taille={26} /></span><p>{g.texte}</p></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
