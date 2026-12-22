import type { Pryl } from "../types.ts";
import { formatPris } from "../utils/format.ts";
import StatusBadge from "./StatusBadge.tsx";
import Button from "./Button.tsx";
import { useLan } from "../context/LanContext.tsx";
import styles from "./PrylKort.module.css";
import { Link } from "react-router";

type PrylKortProps = {
  pryl: Pryl;
  favorit: boolean;
  onToggleFavorit: (id: number) => void;
};

export default function PrylKort({ pryl, favorit, onToggleFavorit }: PrylKortProps) {
  const { lan, dispatch } = useLan();
  const lanad = lan.some((l) => l.pryl.id === pryl.id);

  return (
    <article className={styles.kort}>
      <div className={styles.bild} aria-hidden="true">
        {pryl.emoji}
      </div>
      <h3><Link to={`/prylar/${pryl.id}`}>{pryl.namn}</Link></h3>
      <p className={styles.kategori}>{pryl.kategori}</p>
      <p className={styles.agare}>Ägare: {pryl.agare}</p>
      <p className={styles.pris}>{formatPris(pryl.prisPerDag)} per dag</p>
      <StatusBadge ledig={pryl.ledig} />
      {/* Avstängd om prylen är utlånad eller redan ligger i Mina lån */}
      <Button disabled={!pryl.ledig || lanad} onClick={() => dispatch({ typ: "laggTill", pryl })}>
        {lanad ? "I din lista" : "Låna"}
      </Button>
      {/* Favoritknapp: pressed berättar om den är nedtryckt. onClick anropar funktionen vi fick som prop. */}
      <Button
        variant="sekundar"
        pressed={favorit}
        etikett={`Favorit: ${pryl.namn}`}
        onClick={() => onToggleFavorit(pryl.id)}
      >
        {favorit ? "♥" : "♡"}
      </Button>
    </article>
  );
}
