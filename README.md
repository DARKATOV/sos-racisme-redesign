# SOS Racisme · Website redesign proposal

> **Concept project, not the official website.** This is a bootcamp final project (2021): a team proposal to redesign the website of [SOS Racisme Catalunya](https://www.sosracisme.org). It is not run by the organization or affiliated with it. Forms are disabled in this demo and send no data. For real enquiries or to report racism, use [sosracisme.org](https://www.sosracisme.org).

**Live demo:** https://darkatov.github.io/sos-racisme-redesign/

## What it is

A multi-page React site in Catalan that reorganizes the organization's content:

- **El racisme / Qui som:** history, mission and values, transparency (with a funding chart)
- **Què fem:** campaigns (racial profiling, hate crimes, #AixòÉsRacisme, migrant childhood), training, agenda
- **Informa't:** news, reports, annual reports, real stories, other publications, multimedia
- **Actua:** participate, become a member, collaborate, newsletter
- **SAiD:** information about the support and reporting service, plus site-wide search

## Stack

| | 2021 (original) | 2026 (this update) |
|---|---|---|
| Frontend | Create React App 4, React 17, React Router 5 | **Vite 6, React 19, React Router 7** |
| UI | React Bootstrap, react-spring, Chart.js | React Bootstrap 2.10, @react-spring/web 10, Chart.js 4 |
| Data | Express + PostgreSQL API on Heroku | Static JSON generated from the original SQL seed |
| Hosting | Heroku | **GitHub Pages** via GitHub Actions |

The original Heroku API went offline when Heroku ended its free plan in 2022. The content now comes from `client/src/data/content.json`, generated from `dataBase/dbForms.sql`. `client/src/components/request/staticApi.js` keeps the same routes and response shapes, so the components work unchanged. The original Express backend (`server.js`, `routes/`, `controllers/`) stays in the repo for reference.

## Run locally

```bash
cd client
npm install
npm run dev      # http://localhost:5173
npm run build    # output in client/build
```

Every push builds the site in GitHub Actions (`.github/workflows/deploy-pages.yml`); pushes to `main` also deploy it to GitHub Pages.

## Photo credits

Many images that the site loaded from sosracisme.org (2014–2021) are no longer online. They were replaced with free photos from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license):

- [James Eades](https://unsplash.com/photos/W5UJZF4lnIU) · [Priscilla Du Preez](https://unsplash.com/photos/KNf9AeHpI9o) · [Jon Tyson](https://unsplash.com/photos/Y1TAEMoWUb4) · [Arthur Edelmans](https://unsplash.com/photos/hD0MBIwUTFA) · [Markus Spiske](https://unsplash.com/photos/-PGpi-oKW8I)
- [Faith Eselé](https://unsplash.com/photos/kaqp-myjHOU) · [Viviana Rishe](https://unsplash.com/photos/jxCNJUyjhTs) · [Simone Fischer](https://unsplash.com/photos/kc2JGWQymRs) ([2](https://unsplash.com/photos/Rh1FYpKcYLs)) · [Clay Banks](https://unsplash.com/photos/iz_L6KnDAys)
- [Katie Moum](https://unsplash.com/photos/7XGtYefMXiQ) · [Ricardo Gomez Angel](https://unsplash.com/photos/cw_CxgiymqY) · [Manny Becerra](https://unsplash.com/photos/PfS22eGPzzo) · [Maria Teneva](https://unsplash.com/photos/uHDbnG-Avpc)

## Team

Originally built in [JaiderMateo/SOS-Racisme](https://github.com/JaiderMateo/SOS-Racisme). This repository keeps the full team history.


- [Jaider Mateo Soto](https://github.com/JaiderMateo)
- [Elir25](https://github.com/Elir25)
- [Adrián Sivira](https://github.com/adriansiv)
- [Antonio Pérez (DARKATOV)](https://github.com/DARKATOV)

Content, texts and images belong to SOS Racisme Catalunya and are used here only to illustrate the proposal.
