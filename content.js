/* ==========================================================================
   EDIT THIS FILE to change what the site says.  Everything is plain text.
   Save, refresh the page, done.  (On GitHub: open this file, click the
   pencil, edit, "Commit changes"; the site updates in about a minute.)
   ========================================================================== */
window.SITE = {
  names: { first: "Asya", joiner: "&", second: "Federico" },
  venue: "La Corte e il Sogno",
  venueLink: "https://www.acquaroli.it/location-matrimoni/la-corte-e-il-sogno",   // the venue name opens this page (looks like plain text); "" for no link
  mapsLink: "https://www.google.com/maps/search/?api=1&query=La+Corte+e+il+Sogno%2C+Via+Donatelli+5%2C+Trescore+Balneario",   // the address opens Google Maps (looks like plain text); "" for no link
  page1Layout: "c",                 // first-page designs: "a", "b" or "c" (a without the bridge photo)
  page1Align: "center",   // design "a" only: "center" or "right" (words aligned by their right side)

  /* ---- Page 0: the welcome page ----------------------------------------- */
  welcome: "добро пожаловать, welcome, benvenutə",
  languages: [                      // the order they are shown in; "code" must match a block in "text" below
    { code: "ru", label: "Русский" },
    { code: "en", label: "English" },
    { code: "it", label: "Italiano" }
  ],
  defaultLanguage: "en",            // used when a visitor scrolls on without choosing (phones always start in it)

  countdownTo: "2027-06-13T00:00:00+02:00",   // the wedding day, Italian time (add the hour when you know it)

  /* Effects: set to false to switch one off. */
  effects: {
    intro: true,          // the bouquet on the welcome page is embroidered little by little
    crochetNames: false   // true = names look stitched in yarn (Ana chose plain)
  },

  /* ---- The words, once per language -------------------------------------- */
  text: {
    en: {
      tagline: "",                  // an extra line under the names; leave "" for none
      weekday: "Sunday",            
      date: "June 13 2027",
      place: "Bergamo (Italy)",
      street: "Via Donatelli 5, Trescore Balneario",
      paragraphs: [                 // page 2: one entry per paragraph
        "We're so looking forward to being together in Italy next June!",
        "We're still working out the details of the wedding day, and we'll share them here over the coming months.",
        "We'd love to share our Bergamo with you, so we're planning a few activities and get-togethers in the days leading up to June 13. Stay tuned!",
        "In the meantime, if you're already planning your trip and have any questions about getting here, where to stay, or what to visit, just get in touch."
      ],
      countdownTitle: "See you in Bergamo!",
      units: ["days", "hours", "minutes", "seconds"]
    },
    ru: {
      tagline: "",
      weekday: "Воскресенье",
      date: "13 июня 2027",
      place: "Бергамо (Италия)",
      street: "Via Donatelli 5, Trescore Balneario",
      paragraphs: [
        "Очень ждём, когда в следующем июне мы все соберёмся вместе в Италии!",
        "Мы ещё продумываем детали свадебного дня и в ближайшие месяцы будем добавлять сюда всю информацию.",
        "Нам хочется показать вам наш Бергамо, поэтому мы планируем несколько прогулок, поездок и встреч в дни перед свадьбой.",
        "А пока, если вы уже планируете поездку и у вас есть вопросы о том, как добраться, где остановиться или что посмотреть, пишите нам!"
      ],
      countdownTitle: "До встречи в Бергамо!",
      units: ["дни", "часы", "минуты", "секунды"]
    },
    it: {
      tagline: "",
      weekday: "Domenica",
      date: "13 giugno 2027",
      place: "Bergamo",
      street: "Via Donatelli 5, Trescore Balneario",
      paragraphs: [
        "Non vediamo l'ora di ritrovarci tutti insieme in Italia il prossimo giugno!",
        "Un po' alla volta troverete qui tutte le informazioni sulla giornata e sulla festa.",
        "Ci piacerebbe approfittare dell'occasione per farvi conoscere un po' della nostra Bergamo e trascorrere qualche giorno insieme. Stiamo pensando di organizzare qualche gita e altri momenti da condividere nei giorni che precedono il matrimonio. Vi racconteremo presto cosa abbiamo in mente!",
        "Nel frattempo, se state già organizzando il viaggio e avete domande su come arrivare, dove alloggiare o cosa visitare, scriveteci pure."
      ],
      countdownTitle: "Ci vediamo a Bergamo!",
      units: ["giorni", "ore", "minuti", "secondi"]
    }
  }
};
