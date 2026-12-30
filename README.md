# Portfolio · Saulo Filho

**English** · [Português](README.pt-BR.md)

Saulo Filho's personal site: security tools for AI and the web, firmware for grooveboxes, and a blog.

**Live:** https://saulofilho.github.io/portfolio/

[![Live site](https://img.shields.io/badge/site-live-0a0a0a)](https://saulofilho.github.io/portfolio/) ![No build step](https://img.shields.io/badge/build-none-0a0a0a) ![License: MIT](https://img.shields.io/badge/license-MIT-0a0a0a)

**At a glance:** 100 open source projects, 23 for clients · 4 firmwares accepted on [The Firmware Hub](https://thefirmwarehub.com/) · 7 packages on PyPI and RubyGems · 15 papers · 2 talks · plain HTML, CSS and JavaScript, no build step.

**Contents:** [Sections](#sections) · [Work](#work) · [Lab](#lab) · [Retro](#retro) · [Packages](#packages) · [Writing](#writing) · [Contact](#contact) · [Colors](#colors) · [Blog](#blog) · [Files](#files) · [Run locally](#run-locally)

## Sections

- **About:** the home page opens straight on the intro.
- **Writing:** the 5 most recent blog posts and the talks. The full list of posts is on `blog.html`, grouped by year.
- **Work:** projects grouped into Advertising, Analysis and detection, Apps, Firmware (M-VAVE FM-1 and SMK-37 Pro), Games, Offensive, Planning and generation, and Sound, in alphabetical order.
- **Lab:** Papers, Pixel experiments and Studies, also in alphabetical order.
- **Retro:** odes to old machines: the Commodore 64, the 1984 and 1985 desks, the image editor of the nineties, the screen saver and the music player of 1998, the PC and the CD burner of 1999, and the black laptop of 2001.
- **Let’s connect:** LinkedIn, GitHub, CV, Writing and 押忍.
- **押忍** (`osu.html`): a Matrix-style terminal that reads back what your browser hands to any site without asking: IP, provider and rough location, system, GPU, screen, language and timezone, battery, installed fonts, a fingerprint ID and, live, your cursor, clicks and keys. It ends on the ASCII drawing. Nothing is stored; only the IP lookup leaves the browser (geojs.io, with ipwho.is and ipinfo.io as fallbacks). Enter or space skips the animation, Esc goes home.

## Work

Groups and the projects inside them are in alphabetical order.

### Advertising (the old days)

- **Absolut**: packaging concept: fruit in clear trays shaped like the bottle.
- **Barber**: a site where you could watch job interviews held in a barbershop, and hire the candidates.
- **Kibon**: 3D key visual: an ice cream bar planted in a pot and watered.
- **Kibon Clock**: an ice-cream-bar clock installed on a square in Campinas.
- **Saraiva Pocket Books**: print ad: Twenty Thousand Leagues Under the Sea embroidered on a jeans pocket.
- **Uber**: UberTRIO, a promo inside the Uber app.

### Analysis and detection

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/agent-eval-loop/"><img src="assets/readme/agent-eval-loop.webp" width="240" alt="agent-eval-loop"></a></td>
<td>

**[agent-eval-loop](https://saulofilho.github.io/agent-eval-loop/)**: a local loop to improve LLM agents: collect traces, score them, build datasets, run the suite against the live agent, change the prompt, compare. A SQLite file in your project, no account, and a plugin (MCP and skills) for coding agents. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/DIALECT/"><img src="assets/readme/dialect.webp" width="240" alt="DIALECT"></a></td>
<td>

**[DIALECT](https://saulofilho.github.io/DIALECT/)**: finds where a repository disagrees with itself about the Node version: .nvmrc, package.json, Docker, CI and the docs. It can fail the build on a disagreement, and it draws the repository as a city where each conflict is a red wall.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/exposure-canary/"><img src="assets/readme/exposure-canary.webp" width="240" alt="Exposure Canary"></a></td>
<td>

**[Exposure Canary](https://saulofilho.github.io/exposure-canary/)**: plants canary tokens (URL, DNS, email) on assets you own and tells you when, and from which source, each one was touched.

</td>
</tr>
<tr>
<td width="260"><a href="https://github.com/saulofilho/secscan-python"><img src="assets/readme/secscan-python.webp" width="240" alt="secscan (Python)"></a></td>
<td>

**[secscan (Python)](https://github.com/saulofilho/secscan-python)**: the Python port of the same engine, with the same rules, scores and reports. [![PyPI](https://img.shields.io/pypi/v/secscan-sast?label=PyPI&color=0a0a0a)](https://pypi.org/project/secscan-sast/)

</td>
</tr>
<tr>
<td width="260"><a href="https://github.com/saulofilho/secscan-ruby"><img src="assets/readme/secscan-ruby.webp" width="240" alt="secscan (Ruby)"></a></td>
<td>

**[secscan (Ruby)](https://github.com/saulofilho/secscan-ruby)**: a static analysis engine as a Ruby gem and CLI: hardcoded secrets and sensitive API paths in JavaScript and TypeScript, a risk score, masked SARIF reports and a CI gate. [![RubyGems](https://img.shields.io/gem/v/secscan?label=RubyGems&color=0a0a0a)](https://rubygems.org/gems/secscan)

</td>
</tr>
<tr>
<td width="260"><a href="https://webauditpro.ai.studio/"><img src="assets/readme/webaudit-pro.webp" width="240" alt="WebAudit Pro"></a></td>
<td>

**[WebAudit Pro](https://webauditpro.ai.studio/)**: audits a website for security, SEO, performance, accessibility and privacy, with reports and visual diffs.

</td>
</tr>
</table>

### Apps

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/BURN-IN/"><img src="assets/readme/burn-in.webp" width="240" alt="BURN-IN"></a></td>
<td>

**[BURN-IN](https://saulofilho.github.io/BURN-IN/)**: drop in any mark and it comes back as the ident of a 1980s cyberpunk megacorporation on a tired CRT: phosphor grille, scanlines, misconverged RGB, bloom, tracking tears and a cold division name underneath. Nothing leaves the browser.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/cellframe/"><img src="assets/readme/cellframe.webp" width="240" alt="Cellframe"></a></td>
<td>

**[Cellframe](https://saulofilho.github.io/cellframe/)**: a framework-free TUI kit for the web: boxes, tables, bars, sparklines, spinners, buttons and windows drawn in box-drawing and block characters, measured in whole monospace cells. The markup stays the same and a theme gives the look.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/CEU-E-MAR/"><img src="assets/readme/ceu-e-mar.webp" width="240" alt="CÉU E MAR"></a></td>
<td>

**[CÉU E MAR](https://saulofilho.github.io/CEU-E-MAR/)**: weather and tide in pixel art, for any city: drag through the hours and the light, the sky and the sea follow the day of the place. Ten days of forecast, nine of tide and 114 scenes drawn by code. Installs as an app and opens offline. In Portuguese.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/chrome-bleed/"><img src="assets/readme/chrome-bleed.webp" width="240" alt="CHROME BLEED"></a></td>
<td>

**[CHROME BLEED](https://saulofilho.github.io/chrome-bleed/)**: six live WebGL loops on a black page, where every shape bleeds into a full spectrum. Edit each loop in the browser and export it as a seamless GIF.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/generation-loss/"><img src="assets/readme/generation-loss.webp" width="240" alt="GENERATION LOSS"></a></td>
<td>

**[GENERATION LOSS](https://saulofilho.github.io/generation-loss/)**: runs pictures and video through simulated video gear in the browser: a digital camera and its codec, an NTSC signal, a VHS tape in a tired deck, a glitching TV and a CRT. Each stage simulates the gear, so the artifacts combine the way real ones did. In planning.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/LAGERSTATTE/"><img src="assets/readme/lagerstatte.webp" width="240" alt="LAGERSTÄTTE"></a></td>
<td>

**[LAGERSTÄTTE](https://saulofilho.github.io/LAGERSTATTE/)**: a Cretaceous valley you watch over generations: herds graze, predators hunt, nests hatch, and the dead fossilize into that year’s layer of rock while traits drift through inheritance. You keep a paleontologist’s notebook and dig the strata. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://mare-segura.ai.studio/"><img src="assets/readme/maresegura.webp" width="240" alt="MaréSegura"></a></td>
<td>

**[MaréSegura](https://mare-segura.ai.studio/)**: real-time tide forecasts, live ocean data, under-keel clearance alerts and nautical charts that work fully offline.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/scryer/"><img src="assets/readme/scryer.webp" width="240" alt="SCRYER"></a></td>
<td>

**[SCRYER](https://saulofilho.github.io/scryer/)**: a video feedback visualizer in the browser: two channels, an analog-style feedback loop on the GPU, audio-reactive modulation, MIDI learn, and a recorder that feeds its own output back in.

</td>
</tr>
</table>

<!-- Client work, hidden for now

### Client work (Buena Vista Lab)

Freelance work through my studio, [Buena Vista Lab](https://buenavistalab.com/). Clients include Polícia Federal, Kibon, Uber, Gillette, Brastemp, Saraiva, Absolut and Deco Capinhas.

- [Bad Company](https://github.com/saulofilho/badcompany): site for a creative studio: branding, content and consultancy (site, full stack).
- [Bendito Cheiro Art](https://github.com/saulofilho/benditocheiro): site for a handicraft brand (Netlify CMS, full stack).
- [Botanic Daily Data](https://github.com/saulofilho/green-home): an app for building your own harvest database by tracking and analyzing what goes in (app, full stack).
- [Brastemp B.blend Cápsulas](https://loja.bblend.com.br/): store for Brazil’s first alcoholic drink capsules (VTEX, full stack).
- [Brastemp B.blend Máquinas](https://loja.bblend.com.br/maquinas): store for the B.blend machine that makes drinks, juices and sodas from capsules (VTEX, full stack).
- [DecoSkin](https://www.deco.com.br/): phone cases, screen protectors and accessories (VTEX, full stack).
- [FECMT](https://fecmt.org.br/): news and services for FECMT, the education and culture federation of Mato Grosso (Netlify CMS, full stack).
- [FFWD](https://ffwd.com.br/): agency site with case studies, like Malwee’s 50th anniversary (Netlify CMS, full stack).
- [instaxmmrs](https://github.com/saulofilho/instaxmmrs): a wall of instant photos (Netlify CMS, full stack).
- [Jessyca Creative](https://jessycasilva.work/): portfolio for a creative (Netlify CMS, full stack).
- **LAR Home Decor**: home decor store (Shopify, full stack).
- [Manual do Customer Success](https://manual-customer-success.vercel.app/): landing page for an online course based on Hiram Damin’s book (landing page, full stack).
- **ProductLab**: landing for a sales platform that lets small brands sell like the big players (Shopify, front end).
- [Santa Contabilidade](https://santacontabilidade-pagina-de-materiais.netlify.app/): site for a digital accounting firm (Netlify CMS, full stack).
- [spdwd](https://github.com/saulofilho/spdwd): brand site for Speedweed (site, full stack).
- [WOGO Filmes](https://wogofilmes.com.br/): site for a video production company (Netlify CMS, full stack).
- [ZineTrip](https://github.com/saulofilho/zinetrip): a zine you scroll through (Netlify CMS, full stack).

-->

### Firmware (M-VAVE FM-1 and SMK-37 Pro)

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/afterglow-fm1/"><img src="assets/readme/afterglow.webp" width="240" alt="Afterglow"></a></td>
<td>

**[Afterglow](https://saulofilho.github.io/afterglow-fm1/)**: a live visualizer for any FM-1: its sound, notes, clock and knobs, drawn as falling panels of diagonal lines. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/baile-fm1/"><img src="assets/readme/baile.webp" width="240" alt="BAILE"></a></td>
<td>

**[BAILE](https://saulofilho.github.io/baile-fm1/)**: a funk tracker: tamborzão, Volt Mix, funk 150, mandelão and brega funk, six tracks, patterns chained into a song and 64 live effects. [![Firmware Hub](https://img.shields.io/badge/Firmware_Hub-%E2%9C%93-0a0a0a)](https://thefirmwarehub.com/firmware/baile/)

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/cold-case-fm1/"><img src="assets/readme/cold-case.webp" width="240" alt="COLD CASE"></a></td>
<td>

**[COLD CASE](https://saulofilho.github.io/cold-case-fm1/)**: lo-fi noir: a black-and-white city in the rain, drawn in 1-bit, where a noir jazz band plays the case and every part of the song is a scene. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/coqui-fm1/"><img src="assets/readme/coqui.webp" width="240" alt="COQUÍ"></a></td>
<td>

**[COQUÍ](https://saulofilho.github.io/coqui-fm1/)**: a Latin groovebox: congas, bongos, timbales, güiro and clave, plus a HUMAN knob that loosens the sequencer’s grip. [![Firmware Hub](https://img.shields.io/badge/Firmware_Hub-%E2%9C%93-0a0a0a)](https://thefirmwarehub.com/firmware/coqui/)

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/fliperama-fm1/"><img src="assets/readme/fliperama.webp" width="240" alt="FLIPERAMA"></a></td>
<td>

**[FLIPERAMA](https://saulofilho.github.io/fliperama-fm1/)**: a neighbourhood arcade inside the FM-1: six sound chips, each with its own original game that the music plays by itself. In early development.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/glitch/"><img src="assets/readme/gl-tch.webp" width="240" alt="GL!TCH"></a></td>
<td>

**[GL!TCH](https://saulofilho.github.io/glitch/)**: a neon-noir groovebox with six cyber scales and seven sound sources. It boots in your browser, no device needed. [![Firmware Hub](https://img.shields.io/badge/Firmware_Hub-%E2%9C%93-0a0a0a)](https://thefirmwarehub.com/firmware/glitch/)

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/medieval-monsters-sounds/"><img src="assets/readme/medieval-monsters-sounds.webp" width="240" alt="Medieval Monsters Sounds"></a></td>
<td>

**[Medieval Monsters Sounds](https://saulofilho.github.io/medieval-monsters-sounds/)**: a groovebox where the monsters in the margins of a medieval book play the band. The screen is an illuminated folio, and a beast moves only when its track sounds. [![Firmware Hub](https://img.shields.io/badge/Firmware_Hub-%E2%9C%93-0a0a0a)](https://thefirmwarehub.com/firmware/medievalmonsterssounds/)

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/riddim-fm1/"><img src="assets/readme/riddim.webp" width="240" alt="RIDDIM"></a></td>
<td>

**[RIDDIM](https://saulofilho.github.io/riddim-fm1/)**: a roots reggae firmware: one drop, rockers, steppers and dub, a whole band synthesized on the FM-1 and a dub desk to version the tune while it plays.

</td>
</tr>
<tr>
<td width="260"><a href="https://github.com/saulofilho/sanfona-firmware"><img src="assets/readme/sanfona.webp" width="240" alt="SANFONA"></a></td>
<td>

**[SANFONA](https://github.com/saulofilho/sanfona-firmware)**: turns the M-VAVE SMK-37 Pro keyboard into a forró accordion: the keys are the right hand, the pads the basses, a fader the bellows, with a zabumba and triangle trio. In planning.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/spectral-relief/"><img src="assets/readme/spectral-relief.webp" width="240" alt="Spectral Relief"></a></td>
<td>

**[Spectral Relief](https://saulofilho.github.io/spectral-relief/)**: a music visualizer study for synths: the sound spectrum drawn as a halftone mountain range, for the FM-1 and Ableton Live.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/synth-firmware/"><img src="assets/readme/synth-firmware.webp" width="240" alt="synth-firmware"></a></td>
<td>

**[synth-firmware](https://saulofilho.github.io/synth-firmware/)**: a Claude Code plugin that packages the COQUÍ method for building the next FM-1 firmware.

</td>
</tr>
</table>

### Games

[Pick one off the shelf at GAME PARADISE](https://saulofilho.github.io/game-paradise/), a 1990s rental shop: take a box to the counter, read the back and play.

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/big-gloves/"><img src="assets/readme/big-gloves.webp" width="240" alt="BIG GLOVES"></a></td>
<td>

**[BIG GLOVES](https://saulofilho.github.io/big-gloves/)**: an ode to Bruisers 2D Boxing: pixel boxing seen from the side, one ring. Twelve boxers, five punches and three styles, two players on one keyboard, and a climb past ten men where the damage stays with you.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/BIG-HELMETS/"><img src="assets/readme/big-helmets.webp" width="240" alt="BIG HELMETS"></a></td>
<td>

**[BIG HELMETS](https://saulofilho.github.io/BIG-HELMETS/)**: an ode to Legend Bowl: pixel football seen from above, eleven a side. Eight clubs, twelve plays on offence, a cup in three rounds, and rain and snow that change how the ball and the players behave.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/big-skates/"><img src="assets/readme/big-skates.webp" width="240" alt="BIG SKATES"></a></td>
<td>

**[BIG SKATES](https://saulofilho.github.io/big-skates/)**: an ode to NHL ’94: pixel hockey, six a side, where the one-timer is still the best shot in the game. Eight clubs, playoffs, shootouts, two players on one keyboard, and a machine that cleans the ice between periods.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/big-sneakers/"><img src="assets/readme/big-sneakers.webp" width="240" alt="BIG SNEAKERS"></a></td>
<td>

**[BIG SNEAKERS](https://saulofilho.github.io/big-sneakers/)**: an ode to Hoop Land: pixel basketball, five a side, with a real ball meeting a real ring, so it rattles, rolls and pops out for reasons you can see. Eight clubs, a season with a final, and two players on one keyboard.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/bury-me-twice/"><img src="assets/readme/bury-me-twice.webp" width="240" alt="BURY ME TWICE"></a></td>
<td>

**[BURY ME TWICE](https://saulofilho.github.io/bury-me-twice/)**: horror pinball in pixels, where the ball is a skull, the flippers are arm bones and the drain has teeth. One tall table in three floors, a cemetery, a wood and a cathedral: break three seals, then break the heart.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/GAROA/"><img src="assets/readme/cidade-da-garoa.webp" width="240" alt="CIDADE DA GAROA"></a></td>
<td>

**[CIDADE DA GAROA](https://saulofilho.github.io/GAROA/)**: you become mayor of a São Paulo that already floods, boils and scares people, on a map with the real rivers and districts. Open buried streams, plant shade and light streets before the city falls apart; if it goes well, the drizzle comes back. In English and Portuguese.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/cold-case-fm1/cold-deck/play/"><img src="assets/readme/cold-deck.webp" width="240" alt="COLD DECK"></a></td>
<td>

**[COLD DECK](https://saulofilho.github.io/cold-case-fm1/cold-deck/play/)**: klondike solitaire in the COLD CASE city, with a 52-card pixel-art deck: the court is the people of the case files, and every deal is a case number.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/f14/"><img src="assets/readme/f14.webp" width="240" alt="f14"></a></td>
<td>

**[f14](https://saulofilho.github.io/f14/)**: an ode to Fleet Defender, the 1994 F-14 simulator: catapult off the carrier, meet the bombers far out with Phoenix missiles, then land on the boat. Two seats, training, two cruises and a grade for every landing.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/hound-exe/"><img src="assets/readme/hound-exe.webp" width="240" alt="Hound.exe"></a></td>
<td>

**[Hound.exe](https://saulofilho.github.io/hound-exe/)**: a 1-bit action metroidvania inside an infected computer. You play the hound from scopehound, sniffing and blasting bugs folder by folder down to the kernel. Planned for Steam.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/HOUSE-MONEY/"><img src="assets/readme/house-money.webp" width="240" alt="HOUSE MONEY"></a></td>
<td>

**[HOUSE MONEY](https://saulofilho.github.io/HOUSE-MONEY/)**: an ode to casino games and to three heist films, in the red, black and white of their posters. Three casinos, six games with real odds, and a crew of thirteen to bring together. Play chips only.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/LONGER-DOG/"><img src="assets/readme/longer-dog.webp" width="240" alt="LONGER DOG"></a></td>
<td>

**[LONGER DOG](https://saulofilho.github.io/LONGER-DOG/)**: an ode to Snake, with a dachshund. She digs through the garden looking for a bone, a ball or a kitten, and everything she finds makes her longer.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/MATCH-POINT/"><img src="assets/readme/match-point.webp" width="240" alt="MATCH POINT"></a></td>
<td>

**[MATCH POINT](https://saulofilho.github.io/MATCH-POINT/)**: tennis on a blue court in a garden, late in the afternoon, painted entirely in code. Five courts that change the bounce, five shots, two players on one keyboard, and the score painted on the grass.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/megavolley/"><img src="assets/readme/megavolley.webp" width="240" alt="MEGAVOLLEY"></a></td>
<td>

**[MEGAVOLLEY](https://saulofilho.github.io/megavolley/)**: an ode to Super Volleyball, the 1989 arcade game: pixel volleyball, six a side, seen flat from the side. Three serves, five plays, four hits, a tour of seven halls, and two players on one keyboard.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/mesa-de-cartas/"><img src="assets/readme/mesa-de-lata.webp" width="240" alt="Mesa de Lata"></a></td>
<td>

**[Mesa de Lata](https://saulofilho.github.io/mesa-de-cartas/)**: a pixel-art Brazilian bar with five card tables: truco, solitaire, escopa, pife and buraco. The court cards are twelve Brazilian animals, and they are the ones who play against you. In Portuguese.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/nobody-jumped/"><img src="assets/readme/nobody-jumped.webp" width="240" alt="NOBODY JUMPED"></a></td>
<td>

**[NOBODY JUMPED](https://saulofilho.github.io/nobody-jumped/)**: an ode to the 1991 puzzle game about small animals that walk until something stops them, and an apology to the animals. A film crew is waiting at the edge of the cliff, and your job is to send it home with nothing: nine takes, eight skills and no bomb.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/oss-chess/"><img src="assets/readme/oss-chess.webp" width="240" alt="OSS CHESS"></a></td>
<td>

**[OSS CHESS](https://saulofilho.github.io/oss-chess/)**: samurai chess in pixel art, an ode to Battle Chess. Full rules, five opponents, and every capture is a duel: thirty of them, one for each pairing of attacker and victim. Both sides bow first.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/paper-dog/"><img src="assets/readme/paper-dog.webp" width="240" alt="PAPER DOG"></a></td>
<td>

**[PAPER DOG](https://saulofilho.github.io/paper-dog/)**: an ode to Paperboy, with a dog on the bicycle. She has seven days, twenty houses and a basket of papers, and half the street is waiting for one.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/cold-case-fm1/the-chase/"><img src="assets/readme/the-chase.webp" width="240" alt="THE CHASE"></a></td>
<td>

**[THE CHASE](https://saulofilho.github.io/cold-case-fm1/the-chase/)**: a driving game hidden in the COLD CASE firmware: the road bends at every chord change of your own pattern and you steer on the beat to stay on the suspect’s tail lights. The page has a playable sketch.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/cold-case-fm1/the-files/play/"><img src="assets/readme/the-files.webp" width="240" alt="THE FILES"></a></td>
<td>

**[THE FILES](https://saulofilho.github.io/cold-case-fm1/the-files/play/)**: a noir puzzle in the browser: eight cold cases told in scenes out of order. Put each night back together by ear, since the band only flows in the right order, then find the red evidence and accuse.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/THE-LONG-WAY-HOME/"><img src="assets/readme/the-long-way-home.webp" width="240" alt="THE LONG WAY HOME"></a></td>
<td>

**[THE LONG WAY HOME](https://saulofilho.github.io/THE-LONG-WAY-HOME/)**: a travel game on a pixel globe. Leave Santos, circle the world by train, ship and plane, and be back in 60 days before the money runs out. Ten stops, each with its own animated poster, and prices and departures that change every game.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/cold-case-fm1/tilt/"><img src="assets/readme/tilt.webp" width="240" alt="TILT"></a></td>
<td>

**[TILT](https://saulofilho.github.io/cold-case-fm1/tilt/)**: noir pinball in the COLD CASE city, where whatever is red is what you hit. Six scenes in one night, then the man runs and hides on the table with three balls after him. The band improvises, the ball plays along, and the flippers are cigarettes.

</td>
</tr>
</table>

### Offensive (authorized use only)

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/caipora/"><img src="assets/readme/caipora.webp" width="240" alt="Caipora"></a></td>
<td>

**[Caipora](https://saulofilho.github.io/caipora/)**: red teaming for LLMs and agents with a Brazilian accent: Portuguese attacks, CPF, CNPJ and Pix detection, an agent honeypot and MCP server audits.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/hackbot/"><img src="assets/readme/hackbot.webp" width="240" alt="hackbot"></a></td>
<td>

**[hackbot](https://saulofilho.github.io/hackbot/)**: a ReAct agent that picks security tools against an authorized target, with a scope guard and a kill switch.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/pentest-harness/"><img src="assets/readme/pentest-harness.webp" width="240" alt="pentest-harness"></a></td>
<td>

**[pentest-harness](https://saulofilho.github.io/pentest-harness/)**: LangGraph orchestration for authorized AppSec work, with a scope guard, a human approval gate and dry-run on by default.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/scopehound/"><img src="assets/readme/scopehound.webp" width="240" alt="scopehound"></a></td>
<td>

**[scopehound](https://saulofilho.github.io/scopehound/)**: a human-in-the-loop pentest agent. Scope and limits live in a layer the model can’t touch, and every action is logged.

</td>
</tr>
</table>

### Planning and generation (no LLM)

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/agent-eval-planner/"><img src="assets/readme/agent-eval-planner.webp" width="240" alt="agent-eval-planner"></a></td>
<td>

**[agent-eval-planner](https://saulofilho.github.io/agent-eval-planner/)**: reads an agent’s contract (system prompt, tools, out-of-scope rules) and builds an eval pack: attack prompts, pass/fail criteria, a JSONL suite and fixes. [![RubyGems](https://img.shields.io/gem/v/agent_eval_planner?label=RubyGems&color=0a0a0a)](https://rubygems.org/gems/agent_eval_planner)

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/agent-eval-planner-python/"><img src="assets/readme/agent-eval-planner-python.webp" width="240" alt="agent-eval-planner-python"></a></td>
<td>

**[agent-eval-planner-python](https://saulofilho.github.io/agent-eval-planner-python/)**: the Python port, with the same output. Also runs in GitHub Actions. [![PyPI](https://img.shields.io/pypi/v/agent-eval-planner?label=PyPI&color=0a0a0a)](https://pypi.org/project/agent-eval-planner/)

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/routes_api_spec_generator/"><img src="assets/readme/routes-api-spec-generator.webp" width="240" alt="routes_api_spec_generator"></a></td>
<td>

**[routes_api_spec_generator](https://saulofilho.github.io/routes_api_spec_generator/)**: reads a Rails API’s routes and controllers and writes rswag request specs. No OpenAPI file needed. [![RubyGems](https://img.shields.io/gem/v/routes_api_spec_generator?label=RubyGems&color=0a0a0a)](https://rubygems.org/gems/routes_api_spec_generator)

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/security-pentest-planner/"><img src="assets/readme/security-pentest-planner.webp" width="240" alt="security-pentest-planner"></a></td>
<td>

**[security-pentest-planner](https://saulofilho.github.io/security-pentest-planner/)**: turns OpenAPI specs, code or design docs into a pentest plan: attack vectors, payloads, fixes and RFCs for the structural ones. [![RubyGems](https://img.shields.io/gem/v/security_pentest_planner?label=RubyGems&color=0a0a0a)](https://rubygems.org/gems/security_pentest_planner)

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/security-pentest-planner-python/"><img src="assets/readme/security-pentest-planner-python.webp" width="240" alt="security-pentest-planner-python"></a></td>
<td>

**[security-pentest-planner-python](https://saulofilho.github.io/security-pentest-planner-python/)**: the Python port: scope, engagement, contract risks, plan, fixes and selective RFCs. [![PyPI](https://img.shields.io/pypi/v/security-pentest-planner?label=PyPI&color=0a0a0a)](https://pypi.org/project/security-pentest-planner/)

</td>
</tr>
</table>

### Sound

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/16k-of-air/"><img src="assets/readme/16k-of-air.webp" width="240" alt="16K of Air"></a></td>
<td>

**[16K of Air](https://saulofilho.github.io/16k-of-air/)**: a study of early-eighties sampling in the browser. One sound is 16,384 bytes of 8 bits: draw it, open it from a file or take it apart into harmonics, see it as a landscape, then play it on eight voice cards and a pattern page that saves a WAV.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/disco-noise/"><img src="assets/readme/disco-noise.webp" width="240" alt="DISCO NOISE"></a></td>
<td>

**[DISCO NOISE](https://saulofilho.github.io/disco-noise/)**: vinyl noise to play next to your music: start a track anywhere, drop the needle here and hear both. The album name decides where your record is scratched, and each scratch clicks as it passes the needle.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/NIGHT-SHIFT/"><img src="assets/readme/night-shift.webp" width="240" alt="NIGHT SHIFT"></a></td>
<td>

**[NIGHT SHIFT](https://saulofilho.github.io/NIGHT-SHIFT/)**: a pixel-art street corner where it is always about 2 AM, with a jazz band played by the real world: earthquakes on bass, rain on drums, solar storms on vibes and wind on muted trumpet. The stranger the night, the more windows are lit.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/Oscilloscope/"><img src="assets/readme/oscilloscope.webp" width="240" alt="Oscilloscope"></a></td>
<td>

**[Oscilloscope](https://saulofilho.github.io/Oscilloscope/)**: two channels, a tuner, X-Y and spectrum in the browser, for synths, guitars and pedals. Plug one into your audio interface and see the sound in eight looks, from a phosphor tube to cross-stitch. Your sound never leaves the page.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/reading-frame/"><img src="assets/readme/reading-frame.webp" width="240" alt="READING FRAME"></a></td>
<td>

**[READING FRAME](https://saulofilho.github.io/reading-frame/)**: plays real genes as music in the browser: three letters make a number, three numbers make a note. It opens with four human genes on a sequencing film, each one a loop that drifts against the others.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/SOUND-PROOF/"><img src="assets/readme/sound-proof.webp" width="240" alt="SOUND PROOF"></a></td>
<td>

**[SOUND PROOF](https://saulofilho.github.io/SOUND-PROOF/)**: drop in a song, pick a passage and a palette, and download the poster of its sound as a PNG: a spectrogram where notes draw steps and drums draw stripes. Press Play and the picture is revealed along with the sound. Your music is never uploaded.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/SOUR-SQUARES/"><img src="assets/readme/sour-squares.webp" width="240" alt="SOUR-SQUARES"></a></td>
<td>

**[SOUR-SQUARES](https://saulofilho.github.io/SOUR-SQUARES/)**: a small acid groovebox in the browser: one acid line, six drums, one page. The big blocks are the pattern, squeezing the lemon changes three small things, and a link carries the whole piece.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/synth-desk/"><img src="assets/readme/synth-desk.webp" width="240" alt="SYNTH DESK"></a></td>
<td>

**[SYNTH DESK](https://saulofilho.github.io/synth-desk/)**: learn and set up a synth desk in the browser: patch cables between drawn devices and a judge tells you whether the connection works, and why. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/system-breaker/"><img src="assets/readme/system-breaker.webp" width="240" alt="SYSTEM BREAKER"></a></td>
<td>

**[SYSTEM BREAKER](https://saulofilho.github.io/system-breaker/)**: a music studio in text mode, for desktop browsers: 16 tracks, 17 sound engines, 150 presets, a mixer with effects and a generator that writes patterns and whole songs, with a C++ core compiled to WebAssembly. In progress.

</td>
</tr>
</table>

## Lab

Studies, experiments and papers, in alphabetical order.

### Papers

[Read all fifteen on the library shelf](https://saulofilho.github.io/my-library/): each paper is a leather book that opens on a desk, with what it measured tooled in gold on the spine.

- [ACID ENGINEER: One Synthesizer Core, Two Shells, and a Filter With a Face](https://saulofilho.github.io/acid-engineer/paper/): one C++ synth core shared by a browser page and a DAW plugin, and a face whose mouth is the real filter curve.
- [Caipora: Red Teaming de LLMs, Agentes e Servidores MCP com Foco no Brasil](https://saulofilho.github.io/caipora/paper/): a paper in Portuguese, in the SBC format, that measures the red teaming tool itself on targets of known behavior, then fixes the four flaws it finds and measures again.
- [COLD CASE: A Noir Band and the City It Plays, on a Small Synthesizer](https://saulofilho.github.io/cold-case-fm1/paper/): a technical paper on a lo-fi noir firmware for the M-VAVE FM-1 in which every motion on the screen comes from the music.
- [Exposure Canary: A Small Registry for Canaries on Assets You Own, and What Its Alerts Mean](https://saulofilho.github.io/exposure-canary/paper/): a technical paper that measures a canary token registry on events whose right answer is known, then repairs the faults it finds, lost canaries among them, and measures again.
- [GERMINATE: A Baião That Grows in 252 Bytes](https://saulofilho.github.io/germinate-c64/paper/): a technical paper on a 252-byte Commodore 64 intro where one clock and one LFSR drive both the music and a cellular-automaton field of a thousand trees.
- [Hound.exe: No Way Through, Said the Model](https://saulofilho.github.io/hound-exe/docs/paper/): a technical paper that tests the script that promises a game’s rooms have no shortcuts. In the real game, 7 of the 25 routes it calls impossible open, 3 of them only with an enemy hit.
- [LAGERSTÄTTE: A Seeded Cretaceous Valley That Lays Down Its Own Fossil Record](https://saulofilho.github.io/LAGERSTATTE/paper/): a technical paper on a browser ecosystem that is a pure function of a seed, measured over 500 years and 20 seeds, whose deaths become the layers of its rock.
- [paper-kit: Stating a Number Twice, and What a Source Check Misses](https://saulofilho.github.io/paper-kit/paper/): a technical paper that plants 3,479 errors in copies of thirteen papers. The tool that built them caught 40.2% of the wrong decimals and no number filled in from the wrong key; after a repair it catches 99.8% of those.
- [pentest-harness: A Written Scope as Code, and Where It Is Enforced](https://saulofilho.github.io/pentest-harness/paper/): a technical paper that measures a scope guard for authorized pentests against its own documentation, finds that the run command never calls it, then repairs the gaps and measures again.
- [Prompt PT-BR: “Quando” custa menos que “qd”: contagem de tokens de prompts em português brasileiro](https://saulofilho.github.io/prompt-engineering-ptbr/docs/paper/): a paper in Portuguese that counts what twelve prompts cost in tokens: 12.8% more than in English, and nothing saved by dropping accents or abbreviating.
- [scopehound: One Way Out, and the Tools That Go Around It](https://saulofilho.github.io/scopehound/paper/): a technical paper that tries eight ways of leaving the scope of a pentest on four clients, finds two gaps in the guard, repairs one and measures again.
- [Spectral Relief: The Dots Move, the Tone Stays: An Integer Port of a Printed Spectrogram](https://saulofilho.github.io/spectral-relief/docs/paper/): a technical paper that feeds the same spectra to a floating-point engine and its integer port, measures what survives, and finds a peak marker that sticks on loud low notes.
- [synth-firmware: A Firmware Method Packaged for a Coding Agent, and a Test of Its Rules](https://saulofilho.github.io/synth-firmware/paper/): a technical paper that tests a Claude Code plugin's chip rules against the real compiler, finds two of them too broad, then corrects the rules and the linter and measures again.

#### Bug bounty

Papers from testing MCP servers in bug bounty programs.

- [HARDENED MCP: Anatomy of a Hardened MCP's Authorization](https://saulofilho.github.io/my-library/papers/hardened-mcp/): a technical paper on how a mature commercial MCP server decides who may do what: one tenant selector checked against membership, and one write executor behind three independent checks. No way in was found, and the harness that tested it is reusable.
- [MCP METHOD: Testing MCP Servers for Broken Access Control and Prompt Injection](https://saulofilho.github.io/my-library/papers/mcp-method/): a technical paper on a two-account method: one account seeds a record, the other tries to read it, with a protocol for indirect prompt injection and excessive agency against the AI agent. On a mature commercial target, all seventeen probes came back clean.

### Pixel experiments

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/AGAR/"><img src="assets/readme/agar.webp" width="240" alt="AGAR"></a></td>
<td>

**[AGAR](https://saulofilho.github.io/AGAR/)**: procedural culture specimens: dithered blobs, stars, rings, worms and colonies grown cell by cell, inked in five colours on cream paper, sometimes off register. A catalogue, a generator with PNG and SVG export, and six poster layouts.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/ascii/"><img src="assets/readme/ascii-lab.webp" width="240" alt="ASCII///LAB"></a></td>
<td>

**[ASCII///LAB](https://saulofilho.github.io/ascii/)**: turns images, animated GIFs, video and your webcam into ASCII art in the browser, and exports it as text, PNG or an animated GIF.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/flora/"><img src="assets/readme/dither-flora.webp" width="240" alt="DITHER FLORA"></a></td>
<td>

**[DITHER FLORA](https://saulofilho.github.io/flora/)**: pixel specimens grown from code: dithered blobs, stars, spirals, bursts and cells drawn by scalar fields, contour bands and ordered dither on a tiny grid. No image assets; every reroll is a new specimen.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/filtro-ega-dither/"><img src="assets/readme/filtro-ega-dither.webp" width="240" alt="Filtro EGA Dither"></a></td>
<td>

**[Filtro EGA Dither](https://saulofilho.github.io/filtro-ega-dither/)**: turns photos into late-80s PC game art: tall 1:2 pixels, a short magenta palette and checkerboard dither.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/hello-world/"><img src="assets/readme/hello-world.webp" width="240" alt="Hello World"></a></td>
<td>

**[Hello World](https://saulofilho.github.io/hello-world/)**: a brass globe on a pixel-art desk, with the real day and night of this moment and city lights on the dark side. Spin it, click a place, and the desk clock shows the time in the nearest reference city, while the window follows the sun where you are.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/high-water/"><img src="assets/readme/high-water.webp" width="240" alt="HIGH WATER"></a></td>
<td>

**[HIGH WATER](https://saulofilho.github.io/high-water/)**: nine small water scenes to play with, drawn in software in 256 colours at 320 × 224: a pool, an ocean, a boat, a drum, a reef, a hockey table and more. A study of how Wombletook’s Sega 32X demos could work.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/holotype/"><img src="assets/readme/holotype.webp" width="240" alt="HOLOTYPE"></a></td>
<td>

**[HOLOTYPE](https://saulofilho.github.io/holotype/)**: 9,999 generated specimens, one for each number: form, inks, rarity and an invented Latin name all come from the number, front and back of the card. In early development.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/MISPRINT/"><img src="assets/readme/misprint.webp" width="240" alt="MISPRINT"></a></td>
<td>

**[MISPRINT](https://saulofilho.github.io/MISPRINT/)**: print-plate elements drawn by code: each one split into yellow, blue, black and red plates, each plate dithered on its own screen, worn in patches and knocked off register. Export a PNG or a layered SVG, one group per ink.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/PORE/"><img src="assets/readme/pore.webp" width="240" alt="PORE"></a></td>
<td>

**[PORE](https://saulofilho.github.io/PORE/)**: porous 3D specimens (gyroids, pierced discs, stretched membranes, cell shells) raymarched in WebGL and printed in 1-bit, each shown three ways: dithered on paper, inked on a dark ground and drawn in contour lines.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/raster-gif/"><img src="assets/readme/raster-gif.webp" width="240" alt="RASTER GIF"></a></td>
<td>

**[RASTER GIF](https://saulofilho.github.io/raster-gif/)**: makes looping glitch-raster GIFs in the browser: moiré stripes, a tiny palette, black sync bars and torn lines.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/relic-dither/"><img src="assets/readme/relic-dither.webp" width="240" alt="RELIC_DITHER"></a></td>
<td>

**[RELIC_DITHER](https://saulofilho.github.io/relic-dither/)**: turns a photo into 1-bit dithered archive cards: catalogue and eyewitness cards, a fig. strip, a triptych, a contact sheet or a single plate, in one ink on flat paper with bitmap captions and fake provenance lines. Nothing is uploaded.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/SELVAGE/"><img src="assets/readme/selvage.webp" width="240" alt="SELVAGE"></a></td>
<td>

**[SELVAGE](https://saulofilho.github.io/SELVAGE/)**: counted-stitch plant patterns grown from a seed, in the spirit of folk embroidery borders: samplers, vines, meadows and allover repeats. Export a tile that repeats as SVG or PNG, or turn on the chart and stitch from it.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/spare-parts/"><img src="assets/readme/spare-parts.webp" width="240" alt="SPARE PARTS"></a></td>
<td>

**[SPARE PARTS](https://saulofilho.github.io/spare-parts/)**: a random bin of dithered vector shapes drawn from code: beads, pixels, bars, ticks and outlines in five inks on cream paper. Open any part by its ink layers, compose posters from them, and export as SVG or PNG.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/stage-select/"><img src="assets/readme/stage-select.webp" width="240" alt="STAGE SELECT"></a></td>
<td>

**[STAGE SELECT](https://saulofilho.github.io/stage-select/)**: drop any image and it becomes a scrolling pixel-art arcade stage: cropped to 384 × 224, reduced to a palette taken from the picture, split into parallax layers, with a crowd, clouds and a front frame. The image never leaves the browser. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/WEB-GALAXY/"><img src="assets/readme/web-galaxy.webp" width="240" alt="WEB-GALAXY"></a></td>
<td>

**[WEB-GALAXY](https://saulofilho.github.io/WEB-GALAXY/)**: the Milky Way, 24 real stars, the solar system and its planets in pixel art you can fly through. The planets are where they are today, and each one rings a note as it goes round. No libraries and no images: every pixel is computed.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/wrong-bits/"><img src="assets/readme/wrong-bits.webp" width="240" alt="WRONG BITS"></a></td>
<td>

**[WRONG BITS](https://saulofilho.github.io/wrong-bits/)**: puts your photo through a simulated 12-bit camera sensor, then lets you flip the switches that cross its wires: cut a bit and the sky breaks into rainbow bands, lose a clock pulse and the columns leak. Open a photo or use your camera, and save the result as a PNG. Nothing is uploaded.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/YOU-WERE-HERE/"><img src="assets/readme/you-were-here.webp" width="240" alt="YOU WERE HERE"></a></td>
<td>

**[YOU WERE HERE](https://saulofilho.github.io/YOU-WERE-HERE/)**: your photos as pins on a pixel-art globe: click one and it opens in pixel art, with its place and date. Bring a Google Takeout folder and the pins land by themselves, or pick photos from Google Photos. Five map styles, and one zoom that goes from a single city out to the Milky Way. The photos stay in your browser.

</td>
</tr>
</table>

### Studies

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/acid-engineer/"><img src="assets/readme/acid-engineer.webp" width="240" alt="ACID ENGINEER"></a></td>
<td>

**[ACID ENGINEER](https://saulofilho.github.io/acid-engineer/)**: a study synth for understanding how modern multi-engine synths work: one C++ core that plays in the browser through WebAssembly and in a DAW as a VST3/AU plugin. Glitch, acid and the 1970s. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/black-box/"><img src="assets/readme/black-box.webp" width="240" alt="BLACK BOX"></a></td>
<td>

**[BLACK BOX](https://saulofilho.github.io/black-box/)**: opens the agent’s black box: reads Claude Code transcripts and shows the work the way an engineer would see it, with the phase the agent was in, what it read before changing anything, where things broke and how they got fixed. Parser, timeline and replay use no AI. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/my-library/"><img src="assets/readme/estante.webp" width="240" alt="ESTANTE"></a></td>
<td>

**[ESTANTE](https://saulofilho.github.io/my-library/)**: thirteen technical papers bound in leather on a dark library shelf, with what each one measured tooled in gold on its spine. Click a book and it flies to the desk, opens its cover and turns its real pages. In English and Portuguese.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/faceplate/"><img src="assets/readme/faceplate.webp" width="240" alt="FACEPLATE"></a></td>
<td>

**[FACEPLATE](https://saulofilho.github.io/faceplate/)**: a study of sound panels in 3D: a synth voice, a four-channel mixer, a ten-band equalizer and a hi-fi receiver, wired in series, with every knob, fader, key and switch working. Point at any part to read why it looks the way it does.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/game-paradise/"><img src="assets/readme/game-paradise.webp" width="240" alt="GAME PARADISE"></a></td>
<td>

**[GAME PARADISE](https://saulofilho.github.io/game-paradise/)**: a 1990s game rental shop in pixel art, with twenty of my games on the shelves in seven kinds of box, from cassette to CD-ROM. Point at a box and the game comes up on the television; take it to the counter, turn it round and play.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/learn-to-fly/"><img src="assets/readme/learn-to-fly.webp" width="240" alt="LEARN TO FLY"></a></td>
<td>

**[LEARN TO FLY](https://saulofilho.github.io/learn-to-fly/)**: working aircraft cockpits in pixel art, made for learning: three airliners (Airbus A320, Boeing 737-800, Embraer E190) and four military aircraft (F-14A Tomcat, A-29 Super Tucano, F-5E Tiger II, Mirage III), each from a dark, parked aeroplane to a landing and back to dark. A guide shows one control at a time and waits while you use it. In English and Portuguese.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/rito-academico/"><img src="assets/readme/o-rito.webp" width="240" alt="O rito"></a></td>
<td>

**[O rito](https://saulofilho.github.io/rito-academico/)**: an open guide, in Portuguese, to how a researcher is made in Brazil, from undergraduate research to the postdoc: the stages, the grants, the funnel in public CAPES and CNPq data, and the rules nobody writes down. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/paper-kit/"><img src="assets/readme/paper-kit.webp" width="240" alt="paper-kit"></a></td>
<td>

**[paper-kit](https://saulofilho.github.io/paper-kit/)**: technical papers from HTML, in the 1990s ACM SIGGRAPH look or the Brazilian ABNT norm, with figures drawn by script and a check that every number has a source. Also a Claude Code skill.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/prompt-engineering-ptbr/"><img src="assets/readme/prompt-engineering-ptbr.webp" width="240" alt="prompt-engineering-ptbr"></a></td>
<td>

**[prompt-engineering-ptbr](https://saulofilho.github.io/prompt-engineering-ptbr/)**: prompts written in Portuguese are legitimate, and they don’t need a translation to be taken seriously.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/software-engineer-txt/"><img src="assets/readme/software-engineer-atlas.webp" width="240" alt="Software Engineer Atlas"></a></td>
<td>

**[Software Engineer Atlas](https://saulofilho.github.io/software-engineer-txt/)**: more than 160 linked study notes on software engineering, mostly in Portuguese, from algorithms and system design to MCP and LGPD, with examples, pitfalls, study trails, a map and full-text search.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/support-your-localhost/"><img src="assets/readme/support-your-localhost.webp" width="240" alt="support-your-localhost"></a></td>
<td>

**[support-your-localhost](https://saulofilho.github.io/support-your-localhost/)**: a hub of security tools that run 100% on your own machine. No cloud, no account, and your targets stay with you.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/the-informatico/"><img src="assets/readme/the-informatico.webp" width="240" alt="the informatico"></a></td>
<td>

**[the informatico](https://saulofilho.github.io/the-informatico/)**: a very small TV station run by a flower: an old television that plays short films about the projects on this page, with links to try them.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/vibes/"><img src="assets/readme/vibes.webp" width="240" alt="VIBES"></a></td>
<td>

**[VIBES](https://saulofilho.github.io/vibes/)**: moving patches of colour with grain, in one WebGL2 file with no images: a study of the cover background of the book Vibes em Análise, with ten palettes and PNG export. A personal project, not connected to the authors or the publisher.

</td>
</tr>
</table>

## Retro

Odes to old machines, in alphabetical order. None of them is an emulator.

<table>
<tr>
<td width="260"><a href="https://saulofilho.github.io/128-kbps/"><img src="assets/readme/128-kbps.webp" width="240" alt="128 KBPS"></a></td>
<td>

**[128 KBPS](https://saulofilho.github.io/128-kbps/)**: an ode to the little music player of 1998: skins, an equalizer, a playlist and a visualizer. The bit rate is a knob, and it is real: a small codec runs while you listen, and LOST plays only what was thrown away.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/back-to-1985/"><img src="assets/readme/back-to-1985.webp" width="240" alt="Back to 1985"></a></td>
<td>

**[Back to 1985](https://saulofilho.github.io/back-to-1985/)**: an ode to the 1985 windowing desktop, built from scratch for the browser: tiled windows that never overlap, 640 × 350 in pure black and white, with its own font, icons and pointer. Not an emulator. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/germinate-c64/"><img src="assets/readme/germinate.webp" width="240" alt="GERMINATE"></a></td>
<td>

**[GERMINATE](https://saulofilho.github.io/germinate-c64/)**: a 256-byte intro for the Commodore 64: a baião that sprouts from a seed. It runs on a real C64, in VICE and in the browser. In progress.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/hello-1984/"><img src="assets/readme/hello-1984.webp" width="240" alt="Hello 1984"></a></td>
<td>

**[Hello 1984](https://saulofilho.github.io/hello-1984/)**: an ode to the desk of 1984, built from scratch for the browser: one menu bar, windows that overlap like paper, a Finder with disks and a Trash, eight desk accessories, a paint program and a word processor, in one bit on a 512 × 342 screen. Not an emulator.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/idle-reef/"><img src="assets/readme/idle-reef.webp" width="240" alt="IDLE REEF"></a></td>
<td>

**[IDLE REEF](https://saulofilho.github.io/idle-reef/)**: an ode to the underwater screen saver of 1998, and it keeps the old rule: the reef only comes if you do nothing, and the longer you wait, the better the company. Any key, click or nudge of the mouse ends it.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/labpad/"><img src="assets/readme/lab-pad.webp" width="240" alt="Lab Pad"></a></td>
<td>

**[Lab Pad](https://saulofilho.github.io/labpad/)**: an ode to the ThinkPad and the small machines of 2001: a black laptop in 3D with a red stick in the middle of the keys. Open the lid, it starts, and leaves you at a chat terminal.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/burning-rom/"><img src="assets/readme/oren-burning-rom.webp" width="240" alt="OREN BURNING ROM"></a></td>
<td>

**[OREN BURNING ROM](https://saulofilho.github.io/burning-rom/)**: an ode to burning CDs in 1999: the capacity bar, the log, the buffer, and a pixel Rome that burns while your disc does. You get the fiddle, but every note costs buffer, and at zero the disc is a coaster.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/press-f1/"><img src="assets/readme/press-f1.webp" width="240" alt="PRESS F1"></a></td>
<td>

**[PRESS F1](https://saulofilho.github.io/press-f1/)**: an ode to the power-on self test of a summer 1999 PC: the memory count, the drives answering one by one, the single beep, CMOS Checksum Bad and the blue Setup screen behind F1.

</td>
</tr>
<tr>
<td width="260"><a href="https://saulofilho.github.io/UNTITLED-1/"><img src="assets/readme/untitled-1.webp" width="240" alt="UNTITLED-1"></a></td>
<td>

**[UNTITLED-1](https://saulofilho.github.io/UNTITLED-1/)**: an ode to the image editor of the nineties: sixteen tools, layers, history and filters, on a white page with a brush already in your hand. It opens and saves real .psd files, and nothing is uploaded.

</td>
</tr>
</table>

## Packages

Tools you can install straight from a package registry:

| Package | Registry | Install |
| --- | --- | --- |
| agent-eval-planner | [RubyGems](https://rubygems.org/gems/agent_eval_planner) | `gem install agent_eval_planner` |
| agent-eval-planner (Python) | [PyPI](https://pypi.org/project/agent-eval-planner/) | `pip install agent-eval-planner` |
| security-pentest-planner | [RubyGems](https://rubygems.org/gems/security_pentest_planner) | `gem install security_pentest_planner` |
| security-pentest-planner (Python) | [PyPI](https://pypi.org/project/security-pentest-planner/) | `pip install security-pentest-planner` |
| routes_api_spec_generator | [RubyGems](https://rubygems.org/gems/routes_api_spec_generator) | `gem install routes_api_spec_generator` |
| [secscan (Ruby)](https://github.com/saulofilho/secscan-ruby) | [RubyGems](https://rubygems.org/gems/secscan) | `gem install secscan` |
| [secscan (Python)](https://github.com/saulofilho/secscan-python) | [PyPI](https://pypi.org/project/secscan-sast/) | `pip install secscan-sast` |

On the site, each of these shows a **PyPI** or **RubyGems** badge next to the project, like the **✓ Firmware Hub** badge on the accepted firmwares.

## Writing

Posts are written in Portuguese and each one has an English translation (add `&lang=en` to read it).

- [O Paradoxo do Progresso: por que a evolução tecnológica nos deixou mais fáceis de hackear](https://saulofilho.github.io/portfolio/post.html?p=o-paradoxo-do-progresso) (Dec 10, 2026), in English: [The Paradox of Progress](https://saulofilho.github.io/portfolio/post.html?p=o-paradoxo-do-progresso&lang=en), also on [Medium](https://medium.com/totvsdevelopers/o-paradoxo-do-progresso-por-que-a-evolu%C3%A7%C3%A3o-tecnol%C3%B3gica-nos-deixou-mais-f%C3%A1ceis-de-hackear-faf02ad4109c)
- [A sua Inteligência Artificial é inteligente?](https://saulofilho.github.io/portfolio/post.html?p=a-sua-inteligencia-artificial-e-inteligente) (Aug 31, 2026), also on [Medium](https://medium.com/totvsdevelopers/a-sua-intelig%C3%AAncia-artificial-%C3%A9-inteligente-235709afd1ea)
- [Transformando ruído do time em música para os ouvidos com o Docker](https://saulofilho.github.io/portfolio/post.html?p=transformando-ruido-do-time-em-musica-com-docker) (Aug 14, 2026), also on [Medium](https://medium.com/totvsdevelopers/transformando-ru%C3%ADdo-do-time-em-m%C3%BAsica-para-os-ouvidos-com-o-docker-42af7206833a)
- [Usando a inteligência artificial para atacar a própria API](https://saulofilho.github.io/portfolio/post.html?p=usando-ia-para-atacar-a-propria-api) (Aug 3, 2026), also on [Medium](https://medium.com/totvsdevelopers/usando-a-intelig%C3%AAncia-artificial-para-atacar-a-pr%C3%B3pria-api-acc7c343eb69)

All posts: https://saulofilho.github.io/portfolio/blog.html

### Talks

- [Evaluating agent guardrails](https://www.linkedin.com/feed/update/urn:li:activity:7515769221109358592/): how to test an AI agent’s limits before it reaches a user, with agent-eval-planner and three smoke tests for scope, injection and role (TOTVS, Oct 2026).
- [From pentest to AI skill](https://www.linkedin.com/feed/update/urn:li:activity:7501618206013370370/): how a cybersecurity study plan became a reusable internal AI skill for pentest planning, and where AI must not replace AppSec. With Rachel Bullmann (TOTVS, Sep 2026).

## Contact

- [LinkedIn](https://www.linkedin.com/in/saulofilho/)
- [GitHub](https://github.com/saulofilho)
- [CV (PDF)](https://saulofilho.github.io/portfolio/cv/cv_saulo_filho_en.pdf)
- [押忍](https://saulofilho.github.io/portfolio/osu.html)

## Colors

The **Colors** button in the top bar opens a panel for picking the background and text colors, and the fonts too:

- 11 styles, adapted from the theme picker in [ACID ENGINEER](https://saulofilho.github.io/acid-engineer/), each a color pair with its own fonts: Neon, C64, Win 95, Matrix, DOS, Cyberpunk, Phosphor (from GL!TCH), Noir (from COLD CASE), EGA (from Filtro EGA Dither), Proof (from Spectral Relief) and Caipora;
- 8 ready-made pairs, which change only the colors and keep the fonts of the chosen style (Paper, Lime, Cobalt, Bubblegum, Tomato, Mint, Grape, Butter);
- custom colors, from the picker or by typing a hex value;
- **Surprise me**, which picks a random pair with at least 7:1 contrast;
- **Reset**, which goes back to black on white, in Inter Tight and JetBrains Mono.

The panel shows the contrast of the chosen pair. The choice is saved in the browser (`localStorage`, key `colors`) and applied by `theme.js`, in the `<head>`, before the page paints, so there is no flash. A style's fonts are fetched from Google Fonts only when it is used (or when the panel opens, to show the samples), and `font-size-adjust` evens out their x-height, so the pixel fonts read at the same size. The site's other colors (secondary text, lines, code backgrounds) are derived from those two with `color-mix`.

## Blog

Posts live in `posts/`, one `.md` file per post. To publish, add the file and push to `main`; there is no list to update.

```markdown
---
title: Post title
date: 2026-11-17
description: A sentence or two shown in the list and under the title.
tags: [security, ai]
lang: pt-BR
---

Markdown text. Each `##` becomes an entry in the post's index.
```

- The file name becomes the address: `posts/my-post.md` opens at `post.html?p=my-post`.
- Without `title`, the first `# Heading` in the text is used. Without `date`, a `YYYY-MM-DD-` prefix in the file name works.
- `lang` sets the post's language (the site itself is in English), which helps screen readers and translators.
- `draft: true` hides a post. Files whose names start with `_` are skipped too (see `posts/_template.md`).
- Images can live in `posts/` and be referenced by relative path.
- To break a line without starting a new paragraph, end the line with `\`.
- Code blocks get a language label and a **Copy** button. `##` and `###` headings get a `#` link.
- Reading time is counted at 220 words per minute.

For YouTube videos, use a clickable thumbnail instead of an iframe:

```html
<a class="video" href="https://www.youtube.com/watch?v=ID"><img src="https://i.ytimg.com/vi/ID/hqdefault.jpg" alt="What the video shows"><span class="play">▶ Watch on YouTube</span></a>
```

For Shorts (vertical), use `class="video short"`.

On GitHub Pages, the list of posts comes from the GitHub API (`/repos/saulofilho/portfolio/contents/posts`). Locally, it comes from the server's directory listing. If both fail, the site tries `posts/index.json` (`["file.md", ...]`). The list is cached for 5 minutes in the browser session, so a new post shows up at most 5 minutes after the push. The last good list is also kept in `localStorage`, for when the GitHub API rate limit (60 requests an hour per visitor) says no.

### Translation (PT / EN)

Posts are written in Portuguese, and the English translation lives in `posts/en/` under the same file name (`posts/en/my-post.md`, with `lang: en` in the front matter). When a translation exists, **PT / EN** buttons show up on the home page, the blog and the post itself; the English post carries a "Translated from Portuguese" note.

- The choice comes from `?lang=pt` or `?lang=en` in the address; then from what the visitor picked before (saved in the browser); finally from the browser's language: Portuguese browsers read the original, everyone else reads the translation.
- A post with no file in `posts/en/` always shows the original, with no buttons.
- Translations don't enter the post list: `posts/en/` is only read from the original post.

## Sharing

Every page has a favicon, iOS and Android icons, and Open Graph and Twitter tags. A shared link shows `assets/og.png` (1200×630).

Posts are built in the browser, and social networks don't run JavaScript. So a link to a post shows the blog's general image and description, not the post's own.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Home: About, Work, Writing and contact. PyPI, RubyGems and Firmware Hub badges use the `hub` class |
| `blog.html` | All posts, grouped by year |
| `post.html` | A single post |
| `osu.html`, `osu.css`, `osu.js` | 押忍: the terminal that shows the visitor's data and ends on the ASCII drawing. Standalone, it doesn't use `styles.css` or `main.js` |
| `blog.js` | Reads the `.md` files in `posts/`, parses the front matter and renders with [marked](https://marked.js.org) |
| `theme.js` | Styles (colors and fonts), and applies the saved choice before the page paints |
| `popup.js`, `assets/popup/` | The 1999-style pop-ups on the home page: a video that opens with it and, 15 seconds later, a joke casino. Closing it ends the joke; spinning the roulette opens two spam ads for projects on the page. The X or Esc closes any of them |
| `main.js` | Mobile menu, colors panel and side index |
| `styles.css` | Site styles: Inter Tight and JetBrains Mono, colors derived from `--bg` and `--fg` |
| `sw.js` | Removes the service worker and cache left by the old portfolio |
| `assets/` | Icons (favicon, iOS, Android) and `og.png` |
| `cv/` | The CV as a PDF and the HTML it is printed from (`cv_saulo_filho_en.html`) |
| `posts/` | The blog posts (translations in `posts/en/`) |
| `.nojekyll` | Stops Jekyll from turning the `.md` files into HTML |

Plain HTML, CSS and JavaScript, no build step.

## Run locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Publishing

GitHub Pages, from the root of the `main` branch. Each push to `main` updates the site in about a minute.

## History

The previous portfolio, built with Gatsby, is still in the Git history (commit `38efa42`).

## License

MIT.
