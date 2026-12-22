import { Link, useParams } from "react-router";
import type { Pryl } from "../types.ts";
import Button  from "../components/Button";
import Card  from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import { formatPris } from "../utils/format.ts";
import { useLan } from "../context/LanContext.tsx";

type PrylSidaProps = {
  prylar: Pryl[];
};

export default function PrylSida({ prylar }: PrylSidaProps) {
  const { id } = useParams<{ id: string }>();
  const { lan, dispatch } = useLan();

  const pryl = prylar.find((p) => p.id === Number(id));
  if (!pryl) {
    return (
      <Card rubrik="Prylen finns inte">
        <p>Vi hittade ingen pryl med id {id}.</p>
        <Link to="/">← Tillbaka till alla prylar</Link>
      </Card>
    );
  }

  const redanILista = lan.some((item) => item.pryl.id === pryl.id);
  const arAvstangd = !pryl.ledig || redanILista;

  return (
    <article>
      <Link to="/">← Tillbaka till alla prylar</Link>

      <h2>{pryl.namn}</h2>
      <p>Kategori: {pryl.kategori}</p>
      <p>Ägare: {pryl.agare}</p>
      <p>{formatPris(pryl.prisPerDag)} per dag</p>

      <StatusBadge ledig={pryl.ledig} />

      <Button
        disabled={arAvstangd}
        onClick={() => dispatch({ typ: "laggTill", pryl })}
      >
        {redanILista ? "I din lista" : "Låna"}
      </Button>
    </article>
  );
}
