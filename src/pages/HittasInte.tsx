import Card from "../components/Card"
import { Link } from "react-router"

export default function HittasInte() {
  return (
    <>
      <Card rubrik="Sidan finns inte">Den här adressen leder ingenstans.</Card>
      <Link to="/">Gå till startsidan</Link>
    </>
  )
}
