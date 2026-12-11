/* L’aide-mémoire des contrôles. */
export function Controles() {
  return (
    <div className="controles">
      <div>
        <span>
          <kbd>h</kbd>
          <kbd>j</kbd>
          <kbd>k</kbd>
          <kbd>l</kbd>
        </span>
        <span>se déplacer (flèches confisquées)</span>
      </div>
      <div>
        <span>
          <kbd>4</kbd>
          <kbd>j</kbd>
        </span>
        <span>un nombre répète la commande</span>
      </div>
      <div>
        <span>
          <kbd>Maj</kbd>+<kbd>k</kbd>
        </span>
        <span>
          ouvrir le canal, lire, entrer (ou <kbd>Entrée</kbd>)
        </span>
      </div>
      <div>
        <span>
          <kbd>j</kbd>
        </span>
        <span>faire défiler un dialogue</span>
      </div>
      <div>
        <span>
          <kbd>i</kbd>
          <kbd>a</kbd>
          <kbd>o</kbd>
        </span>
        <span>
          zone 2&nbsp;: écrire dans le vide, puis <kbd>Échap</kbd>
        </span>
      </div>
      <div>
        <span>
          <kbd>:</kbd>
          <kbd>q</kbd>
          <kbd>!</kbd>
        </span>
        <span>se déconnecter d’un combat</span>
      </div>
      <div>
        <span>
          <kbd>⌨</kbd>
        </span>
        <span>sur mobile, bouton «&nbsp;Ouvrir le clavier&nbsp;» sous l’écran</span>
      </div>
    </div>
  );
}
