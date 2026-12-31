import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  ScrollText,
  Compass,
  Church,
  FileText,
} from "lucide-react";
import { DonationButton } from "../components/Interaction";
import ArchitecturalVisionReveal from "../components/ArchitecturalVisionReveal";
import PriestMottoCarousel from "../components/PriestMottoCarousel";
import PhotoCarousel from "../components/PhotoCarousel";
import Foundation from "../components/Foundation";
import Entrance from "../components/Entrance";
import PomelnicButton from "../components/PomelnicButton";
import ContractLink from "../components/ContractLink";
import { assets, stages } from "../content/site";
import { domain, parish } from "../config/parish";
import { formsReady } from "../lib/env";
export const metadata = domain
  ? { alternates: { canonical: "/" }, openGraph: { url: "/" } }
  : {};
const icons = [BookOpen, ScrollText, Compass, Church];
export default function Home() {
  const { priest } = parish;
  return (
    <>
      <section className="hero">
        <div className="wrap story-hero">
          <div className="hero-title">
            <small className="eyebrow">O nouă parohie. Un nou început.</small>
            <h1>
              Biserica Ortodoxă
              <br />
              „Întâmpinarea Domnului”
            </h1>
            <div className="location">
              <span className="city">Oradea</span>
              <span>În pregătirea construirii</span>
            </div>
          </div>
          <figure className="hero-art">
            <Image
              src={assets.concept}
              alt="Ilustrație conceptuală a bisericii cu turle și clopotniță"
              width={1672}
              height={941}
              sizes="(min-width: 900px) 57vw, 100vw"
              preload
            />{" "}
          </figure>
          <div className="hero-invite">
            <h2>Împreună zidim un lăcaș de credință.</h2>
            <DonationButton location="pagina-principala-sus">
              Susține construcția
            </DonationButton>
            <p>
              Cu credință, nădejde și binecuvântare, punem început unei noi
              biserici ortodoxe în Oradea.
            </p>
            <a className="textlink" href="#proiect">
              Descoperă proiectul <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </section>
      <section id="proiect">
        <div className="wrap vision">
          <div>
            <small className="eyebrow">Viziunea noastră</small>
            <h2>De la credință la temelie.</h2>
            <p>
              Orice biserică începe cu o rugăciune și cu oameni care cred într-o
              lucrare comună.
            </p>
            <p className="hint">Glisați pentru a descoperi viziunea.</p>
          </div>
          <ArchitecturalVisionReveal />
        </div>
      </section>
      <section className="journey">
        <div className="wrap">
          <small className="eyebrow">Etapele proiectului</small>
          <h2>Unde ne aflăm astăzi?</h2>
          <Entrance>
            <ol className="milestones">
              {stages.map(([label, status], i) => {
                const Icon = icons[i];
                return (
                  <li
                    key={label}
                    aria-current={
                      status === "Etapa actuală" ? "step" : undefined
                    }
                  >
                    <i>
                      <Icon />
                    </i>
                    <div>
                      <strong>{label}</strong>
                      <small>{status}</small>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Entrance>
        </div>
      </section>
      <section className="pastor">
        <div className="wrap pastor-inner">
          <div className="pastor-heading">
            <span className="eyebrow">Cuvântul părintelui</span>
            <h2>{priest.displayName}</h2>
            <p>{priest.role}</p>
          </div>
          {priest.photos.length > 0 && (
            <PhotoCarousel
              photos={priest.photos}
              label="Fotografii cu părintele"
            />
          )}
          <div>
            <PriestMottoCarousel mottos={priest.mottos} />
            <Link className="textlink" href="/parintele-paroh">
              Cunoaște părintele <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section id="donatii">
        <div className="reading">
          <Foundation />
          <small className="eyebrow">Fii parte din această lucrare</small>
          <h2>Fiecare dar așază o cărămidă.</h2>
          <p>
            Ridicarea unei biserici este mai mult decât o lucrare de
            construcție. Este o lucrare a credinței, a dragostei și a comuniunii
            dintre oameni.
          </p>
          <p>
            Orice sprijin, oricât de mic, poate contribui la împlinirea acestei
            lucrări.
          </p>
          <DonationButton location="pagina-principala">
            Donează pentru biserică
          </DonationButton>
          <p>
            Vă mulțumim pentru fiecare gând bun, pentru fiecare rugăciune și
            pentru fiecare dar.
          </p>
        </div>
      </section>
      <section id="redirectioneaza" aria-labelledby="titlu-230">
        <div className="reading">
          <small className="eyebrow">Formularul 230</small>
          <h2 id="titlu-230">Redirecționează 3,5% din impozit</h2>
          <p>
            Dacă ai venituri din salarii sau pensii, poți direcționa către
            parohie 3,5% din impozitul pe care îl datorezi deja statului. Nu te
            costă nimic în plus: completezi și semnezi formularul online, iar
            parohia îl primește gata completat.
          </p>
          <Link className="button" href="/formular-230">
            <FileText size={17} />
            Completează formularul 230
          </Link>
        </div>
      </section>
      <section id="pomelnice" aria-labelledby="titlu-pomelnice">
        <div className="reading">
          <small className="eyebrow">Rugăciune și pomenire</small>
          <h2 id="titlu-pomelnice">Pomelnice</h2>
          <p>
            Trimite numele celor dragi, vii și adormiți, pentru a fi pomeniți în
            rugăciune, împreună cu darul tău pentru biserică.
          </p>
          <PomelnicButton ready={formsReady()} />
        </div>
      </section>
      <section id="sponsorizari" aria-labelledby="titlu-sponsorizari">
        <div className="reading">
          <small className="eyebrow">Pentru firme și SRL-uri</small>
          <h2 id="titlu-sponsorizari">Susține biserica prin sponsorizare</h2>
          <p>
            Firma ta poate sprijini ridicarea bisericii printr-o sponsorizare în
            bani sau în bunuri. Descarcă contractul și stabilește împreună cu
            parohia detaliile sponsorizării înainte de semnare.
          </p>
          <div>
            <ContractLink href="/documente/contract-sponsorizare-parohie.docx">
              Descarcă contractul cu datele parohiei (Word)
            </ContractLink>
          </div>
        </div>
      </section>
    </>
  );
}
