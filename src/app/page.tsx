import Image from "next/image";

import LeadForm from "@/components/LeadForm";
import { site } from "@/config/site";

const trustItems = [
  "Lokale monteurs in Rotterdam",
  "Transparante prijsindicatie vooraf",
  "Werk netjes achtergelaten",
  "Ook bereikbaar voor spoed",
];

const services = [
  {
    title: "Lekkage opsporen",
    text: "Snel onderzoek bij vochtplekken, druppelende leidingen en lekkende kranen.",
  },
  {
    title: "Afvoer ontstoppen",
    text: "Hulp bij verstopte gootstenen, doucheputjes, toiletten en hoofdafvoeren.",
  },
  {
    title: "CV en warm water",
    text: "Storingen, drukverlies en onderhoud aan ketels, radiatoren en leidingen.",
  },
  {
    title: "Sanitair installeren",
    text: "Plaatsen en vervangen van kranen, toiletten, wastafels en aansluitingen.",
  },
];

const steps = [
  {
    title: "Vertel wat er speelt",
    text: "Stuur uw postcode, probleem en contactgegevens via het formulier.",
  },
  {
    title: "We bellen u terug",
    text: "Een loodgieter schat de urgentie in en bespreekt de verwachte aanpak.",
  },
  {
    title: "Monteur komt langs",
    text: "We lossen het probleem netjes op en geven duidelijk advies voor daarna.",
  },
];

const reviews = [
  {
    name: "M. de Vries",
    area: "Kralingen",
    text: "Binnen een uur was de lekkage onder de wastafel verholpen. Duidelijke prijs en netjes gewerkt.",
  },
  {
    name: "S. Aydin",
    area: "Delfshaven",
    text: "Fijn dat er eerst werd gebeld met uitleg. De verstopping was dezelfde ochtend opgelost.",
  },
  {
    name: "J. Vermeulen",
    area: "Hillegersberg",
    text: "Rustige vakman, goede communicatie en geen verrassingen achteraf. Aanrader.",
  },
];

const faqs = [
  {
    question: "Werken jullie ook buiten kantooruren?",
    answer:
      "Ja, bij spoedklussen zoals lekkage of een ernstige verstopping plannen we zo snel mogelijk een monteur in.",
  },
  {
    question: "Krijg ik vooraf een prijs?",
    answer:
      "We geven vooraf een duidelijke indicatie op basis van uw situatie. Als er extra werk nodig is, bespreken we dat eerst.",
  },
  {
    question: "Welke regio bedienen jullie?",
    answer:
      "We werken in Rotterdam en omliggende plaatsen, waaronder Schiedam, Capelle aan den IJssel en Vlaardingen.",
  },
  {
    question: "Is dit een echt loodgietersbedrijf?",
    answer:
      "Nee, dit is een demo voor SpiderSolutions. De flow laat zien hoe een leadgerichte website voor lokale dienstverleners werkt.",
  },
];

export default function Home() {
  return (
    <main className="bg-zinc-50 text-zinc-950">
      <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
        <Image
          src="/rotterdam-plumber-hero.png"
          alt="Loodgieter repareert leidingwerk onder een wastafel"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/76 to-zinc-950/20" />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col px-5 py-5 sm:px-8 lg:px-10">
          <nav className="flex items-center justify-between gap-4">
            <a className="text-base font-bold sm:text-lg" href="#">
              {site.name}
            </a>
            <a
              className="rounded-md bg-white px-4 py-2 text-sm font-bold text-zinc-950 transition hover:bg-teal-50"
              href={`tel:${site.phone}`}
            >
              Bel {site.phone}
            </a>
          </nav>

          <div className="grid min-h-[560px] max-w-3xl content-center py-12 sm:min-h-[600px] lg:min-h-[640px]">
            <p className="mb-4 inline-flex w-fit rounded-md border border-teal-300/60 bg-teal-500/12 px-3 py-2 text-sm font-bold text-teal-100">
              {site.responseTime} in {site.serviceArea}
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] sm:text-5xl lg:text-6xl">
              Loodgieter nodig in Rotterdam? Snel hulp bij lekkage en
              verstopping.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-100">
              Rotterdam Loodgieters Service helpt particuliere woningen en
              kleine bedrijven met spoedreparaties, onderhoud en installatie.
              Vertel wat er aan de hand is en wij bellen u snel terug.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="rounded-md bg-red-600 px-5 py-3 text-center text-base font-bold text-white shadow-lg shadow-red-950/25 transition hover:bg-red-700"
                href="#contact"
              >
                Direct hulp aanvragen
              </a>
              <a
                className="rounded-md border border-white/40 bg-white/10 px-5 py-3 text-center text-base font-bold text-white backdrop-blur transition hover:bg-white/18"
                href={`tel:${site.phone}`}
              >
                Spoedlijn bellen
              </a>
            </div>
            <dl className="mt-9 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["4.8/5", "klantscore"],
                ["24/7", "spoed"],
                ["850+", "klussen"],
                ["10 jaar", "ervaring"],
              ].map(([value, label]) => (
                <div
                  className="rounded-lg border border-white/18 bg-white/10 p-3 backdrop-blur"
                  key={label}
                >
                  <dt className="text-xl font-black">{value}</dt>
                  <dd className="mt-1 text-xs font-semibold uppercase text-zinc-200">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-white py-6">
        <div className="mx-auto grid max-w-6xl gap-3 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
          {trustItems.map((item) => (
            <div className="flex items-center gap-3 text-sm font-bold" key={item}>
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-teal-100 text-teal-800">
                ✓
              </span>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <div>
          <p className="text-sm font-black uppercase text-red-700">
            Probleem vandaag
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
            Een lekkage of verstopping wacht niet tot morgen.
          </h2>
        </div>
        <div className="grid gap-5 text-lg leading-8 text-zinc-700">
          <p>
            Water op de vloer, een toilet dat niet doorspoelt of een ketel die
            uitvalt geeft direct stress. Daarom draait deze demo om snelle
            conversie: duidelijke belknoppen, vertrouwen en een formulier dat
            meteen de juiste gegevens verzamelt.
          </p>
          <p>
            Achter de schermen wordt iedere aanvraag opgeslagen, per e-mail
            gemeld en doorgestuurd naar automatisering. Precies het soort flow
            dat SpiderSolutions voor lokale dienstverleners bouwt.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase text-teal-700">
              Diensten
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              Loodgieterswerk voor woningen en kleine bedrijven.
            </h2>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                className="rounded-lg border border-zinc-200 bg-zinc-50 p-5 shadow-sm"
                key={service.title}
              >
                <h3 className="text-lg font-black">{service.title}</h3>
                <p className="mt-3 leading-7 text-zinc-700">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase text-red-700">
              Werkwijze
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              Van aanvraag naar afspraak zonder gedoe.
            </h2>
          </div>
          <div className="grid gap-4">
            {steps.map((step, index) => (
              <article
                className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm sm:grid-cols-[56px_1fr]"
                key={step.title}
              >
                <div className="grid size-12 place-items-center rounded-md bg-zinc-950 text-lg font-black text-white">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-black">{step.title}</h3>
                  <p className="mt-2 leading-7 text-zinc-700">{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-black uppercase text-teal-300">
                Reviews
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
                Vertrouwen begint bij duidelijke communicatie.
              </h2>
            </div>
            <p className="rounded-md bg-amber-300 px-4 py-2 text-sm font-black text-zinc-950">
              Gemiddeld 4.8 uit 5
            </p>
          </div>

          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                className="rounded-lg border border-white/12 bg-white/8 p-5"
                key={review.name}
              >
                <p className="leading-7 text-zinc-100">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="mt-5 font-black">{review.name}</p>
                <p className="text-sm text-zinc-300">{review.area}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div>
          <p className="text-sm font-black uppercase text-teal-700">FAQ</p>
          <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
            Veelgestelde vragen.
          </h2>
        </div>
        <div className="grid gap-3">
          {faqs.map((faq) => (
            <details
              className="group rounded-lg border border-zinc-200 bg-white p-5 shadow-sm"
              key={faq.question}
            >
              <summary className="cursor-pointer list-none text-lg font-black">
                {faq.question}
              </summary>
              <p className="mt-3 leading-7 text-zinc-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-white py-16" id="contact">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div>
            <p className="text-sm font-black uppercase text-red-700">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              Beschrijf uw klus. Wij nemen snel contact op.
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-700">
              Vul de belangrijkste gegevens in. De aanvraag wordt automatisch
              verwerkt zodat het team direct kan opvolgen.
            </p>
            <div className="mt-8 grid gap-3">
              <a
                className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-bold transition hover:border-teal-300"
                href={`tel:${site.phone}`}
              >
                Spoedlijn: {site.phone}
              </a>
              <a
                className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-bold transition hover:border-teal-300"
                href={`mailto:${site.email}`}
              >
                E-mail: {site.email}
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-5 shadow-sm sm:p-7">
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}
