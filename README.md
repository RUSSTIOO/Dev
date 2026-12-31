# Dev Empire 1972 — Studio Tycoon

A browser-based game development studio management simulator. Start in 1972 and grow a studio through changing hardware generations, production challenges, staff decisions, technology and market competition.

## Run locally
1. Extract the project ZIP.
2. Open `index.html` in a modern browser.
3. No build step or server is required. Google Fonts are optional; the game uses system fallbacks if the font service is unavailable.

## Gameplay
- The main navigation is grouped into Studio, The Industry, Business and Corporate Group sections to make the larger simulator easier to explore.
- **World & hardware** is the industry directory: browse your own studios and independent competitors, compare their reputation and health, inspect console manufacturers, and see available and upcoming hardware generations. Company closures and acquisitions are recorded in the industry history.
- **Game projects** includes a launch planner. Once a project is ready to ship, schedule its exact release month and year from the project list, then adjust the date if final QA requires more time.
- Start and manage projects through concept, pre-production, production, alpha, beta, QA and release.
- Choose genre, theme, art direction, audience, scale, gameplay direction, story, mode, features and platforms.
- Hire and train specialists. Salaries and operating costs are charged monthly.
- Assign dedicated specialists to each project. Employee morale and workload affect production capacity; spreading staff across too many projects creates pressure.
- Build and upgrade studio facilities: headquarters, QA laboratory, render/audio suite and research workshop. Each facility has a purchase cost and recurring monthly upkeep.
- Advance time using **Advance month**. Production, staff costs, sales tails, market demand, rivals and research all update.
- Research technology to unlock capabilities and improve production.
- Monitor cashflow, borrow funds, repay debt and avoid prolonged insolvency.
- Released games continue to generate a declining sales tail. Strong releases improve reputation and community size.
- Operate online games with free-to-play and subscription models, recurring player activity, DLC, catalogue licensing and anti-piracy investment.
- Build a competitive gaming scene: host multi-month esports tournaments, fund prize pools, secure event sponsors and upgrade competitive infrastructure.
- Launch speedrun leaderboards and limited-time seasonal events to bring players back, grow communities and generate event-related revenue.
- Track active players, peak concurrency, competitive audience, event sponsorship income and game revenue from the Live Services dashboard.
- Save data is automatically stored in browser localStorage. Use Export save / Import save to move progress between browsers or devices.

## GitHub Pages
1. Upload `index.html`, `style.css` and `script.js` to the root of a GitHub repository.
2. Open **Settings → Pages**.
3. Select the `main` branch and `/ (root)` folder.
4. Save and open the published Pages URL.

## Project structure
- `index.html` — application shell and script/style references.
- `style.css` — responsive interface and visual system.
- `script.js` — simulation rules, state, production, finance, staff assignments, facilities, research, industry and save handling.
- `README.md` — this guide.

## Validation notes
- `node --check script.js` passed (JavaScript syntax).
- Static checks passed for the Operations navigation, facility purchase handler, project staffing controls, monthly facility upkeep, legacy-save migration and local HTML asset references.
- The ZIP contains the four expected project files and passed archive integrity validation.
- A headless Chromium launch was attempted, but the browser process timed out in this environment. Therefore full visual rendering, clicking through every modal, localStorage behavior across browsers and long-run simulation balance remain unverified and should be tested in a normal desktop/mobile browser.

## Industry expansion

The industry simulation now includes milestone events that represent major shifts in the business: the 1983 console-market contraction, optical media, online gaming, mobile games, independent digital publishing, and cloud-era production. These events are logged in the studio news feed and influence market demand.

The Industry screen also supports two new strategic systems:

- **Studio acquisitions:** purchase a rival based on its treasury, reputation, and release catalogue. Its cash and catalogue transfer to your company, and the rival leaves the market.
- **Platform partnerships:** pay a signing fee and monthly support cost for an 18-month co-marketing agreement. Releases that include the partner platform receive a sales-reach bonus while the agreement is active.

Existing version-2 saves receive safe defaults for the new industry and partnership fields.


## Publisher and hardware partnerships

- Publishing offers now vary by advance, revenue share and launch-marketing reach. An active agreement applies to the next release.
- Console manufacturer licensing is negotiated per active platform. Agreements last 24 months, add co-marketing reach, reduce the platform royalty on the selected hardware, and include a signing fee plus monthly support cost.
- Platform royalties are deducted from release revenue and recorded in each game's release data.
- Existing version-2 saves are migrated with empty manufacturer-agreement data, so existing campaigns remain usable.


## Expanded research roadmap
The R&D tree includes new production, creative, business, technology and future-tech upgrades. Research can improve production speed, project costs, release quality, revenue, market reach and monthly research output. Later technologies become available as the in-game calendar advances.

## Press, showcases and review system

- The **Press & Shows** screen tracks public hype, media credibility, showcase attendance, critic reviews and controversies.
- Players can spend funds to attend industry showcases or arrange press tours. These activities build attention and media credibility; hype gradually fades each month.
- Every release receives separate critic and audience scores, plus three publication reviews with short editorial critiques.
- Strongly reviewed games can improve media credibility and generate extra attention. Poorly reviewed games can trigger moderate or major public controversies, reduce reputation and credibility, and weaken launch sales.
- Annual industry showcase announcements are added to the news and events feed. Existing saves receive default press data, and older releases retain their previous score as a compatibility fallback.

## Player community, patches and legacy editions

- **Player community:** monthly fan discussions and player feedback appear in Press & Shows. Community sentiment can rise or fall as players react to the catalogue.
- **Community Q&A:** spend $5,000 to engage with players and improve sentiment.
- **Quality updates:** spend $8,000 on a post-launch support update. Updates improve community sentiment and can improve the weakest original release's audience reception.
- **Remasters:** an original release becomes eligible after 8 in-game years. A remaster is a lower-cost restoration with a moderate sales and quality boost.
- **Remakes:** an original release becomes eligible after 15 in-game years. A remake costs more and offers a larger refresh.
- **Definitive editions:** an original release becomes eligible after 25 in-game years. This is the most expensive edition tier, with the largest quality and launch-reach uplift.
- Edition releases are separate catalogue entries linked to the original. Each original can receive each edition tier once. Existing saves estimate catalogue age from the release year when age data is first added.
- Highly rated original games can occasionally be rediscovered years later as cult classics, creating legacy sales and community discussion.

## Franchise, physical retail, merchandise and fanbase systems

- **Franchise management:** successful releases with franchise potential can launch direct sequels or lower-cost spin-offs. New entries inherit the original universe and platform context, receive their own launch scores and revenue, and are linked to the parent title in save data.
- **Physical retail stock:** the **Stores & Merch** screen lets the studio choose how many physical discs to manufacture for each released game. Orders have an upfront per-disc cost. Inventory remains in stock until sold, so over-ordering ties up cash; monthly retail demand is estimated from the game's sales history, quality and community sentiment.
- **Merchandise:** manufacture art posters, studio T-shirts, character plushies and collector figures. Product categories unlock as the in-game calendar advances. Manufacturing is paid upfront and items sell gradually from inventory.
- **Fanbase tiers:** the studio audience is described from early audience through growing community, dedicated fanbase, huge fandom and global phenomenon. Successful releases, franchise launches and merchandise sales can grow the fanbase.
- **Launch bugs:** releases can ship with a number of known bugs. Project scale, release quality, QA staffing and QA facilities influence the number of issues. Persistent bugs can reduce community sentiment and generate player complaints.
- **Bug-fix updates:** a dedicated $12,000 update targets the game with the most known bugs, fixes a portion of them, and improves player sentiment and audience reception. The existing $8,000 quality update also reduces a small number of bugs on its target release.
- **Save compatibility:** existing version-2 saves receive default inventory, merchandise and bug-tracking fields when loaded. The existing local save key and JSON save format remain unchanged.

## Pricing, pre-orders and investment expansion

- **Dynamic game pricing:** Adjust a released game's retail price from Stores & Merch. Higher prices increase revenue per sale but reduce demand; discounts can increase demand while reducing the margin available to cover studio costs. The demand adjustment affects catalogue sales and physical-store demand too.
- **Pre-order campaigns:** Once a project reaches Ready to ship, open its project panel and launch a pre-order campaign. Pay an upfront promotion cost, choose an early-buyer price and secure projected reservations. Pre-orders convert into launch sales when the game ships.
- **Investors:** The Finance screen offers three investor tiers. Investment capital is added immediately without increasing loan debt, but the investor receives a share of monthly catalogue and physical game revenue for a fixed term.
- **Debt interest:** Outstanding business loans accrue monthly interest, in addition to scheduled repayments. Monitor cashflow before taking on more obligations.

Existing version-2 saves remain supported. New investment, price and pre-order fields are initialized safely for older saves.


## Industry shows and console-exclusive partnerships

- A recurring calendar of trade shows, independent showcases, hardware summits and annual awards events.
- Attend events for a fee to build public hype, press credibility and console-manufacturer relationships.
- Negotiate project-specific console-exclusive publishing partnerships for ready-to-ship games.
- Console partners provide upfront funding and launch marketing reach in exchange for a timed exclusive launch window.
- Games launch on the partner's platform first, then automatically release on their other originally selected platforms when the exclusivity period ends.
- Exclusive deals are saved and migrated safely with existing version-2 saves.

## Permanent console exclusives and development minigames

- **Permanent platform exclusives:** when a project is ready to ship, negotiate directly with a console manufacturer for a title-specific publishing deal. The manufacturer pays a substantially larger upfront advance than a timed exclusive. The title launches only on the selected console and remains exclusive to that platform; the other planned platforms are not added later. This does not transfer ownership of the studio or its other games.
- **Timed exclusives remain available:** choose a shorter exclusive launch window for a smaller advance. Once the agreed period ends, the other platforms in the original project plan are automatically added.
- **Code Sprint minigame:** during Production or Alpha, answer three practical development scenarios. Correct answers improve project quality and can move production progress forward. Each project can complete this minigame once.
- **Bug Hunt minigame:** during Beta or QA, answer three QA and debugging scenarios. Correct answers improve project quality and reduce the expected launch bug count. Each project can complete this minigame once.
- Minigame completion flags and exclusive contract terms are stored on the existing project/game save objects. Existing version-2 saves remain compatible and receive defaults when required.


## Bankruptcy, investor confidence, industry research race and fan demand

- **Financial distress and bankruptcy protection:** consecutive insolvent months trigger creditor warnings, then serious-distress notices. Six consecutive months below zero cash place the studio into bankruptcy protection and pause time advancement.
- **Emergency restructuring:** while insolvent, the studio can negotiate one rescue restructuring. It reduces outstanding debt, provides bridge financing and requires a smaller workforce with lower morale. This is a one-time recovery option per company run.
- **Restart or recover:** after bankruptcy, the player can restart in January 1972 or import an earlier exported save.
- **Investor confidence:** a live 0–100 score reflects studio reputation, fanbase, community sentiment, cash reserves, debt, awards and relative technology standing. Investor offers scale with confidence, and low confidence can cause investors to decline.
- **Rival research race:** rival studios independently accumulate technology progress every month. The studio can be a research leader, frontrunner, keep pace or fall behind. This standing contributes to investor confidence.
- **Fan sequel demand:** successful and beloved releases can attract explicit sequel requests in community chatter. Each game's sequel-demand score is displayed in its portfolio card and details.
- **Industry awards and Hall of Fame:** annual awards now distinguish nominees, award-winning releases, Game of the Year and industry-defining masterpieces. Major award winners gain fans, hype, reputation and a permanent Hall of Fame record.
- Existing version-2 saves are migrated with safe defaults for bankruptcy, rival research progress, community sentiment and award records.

- **Unsolicited console approaches:** once the studio has a reputation of at least 30 and at least one released game, console manufacturers may approach with a limited-time co-marketing offer. Accepting grants an advance, improves the manufacturer's relationship and activates a timed platform royalty/marketing agreement; declining removes the offer.

## Live Services, Subscription Platforms & Piracy Expansion

- New **Live Services** navigation screen with per-game active-player estimates, peak player counts, monthly revenue, lifetime revenue and estimated piracy losses.
- New project business models: premium paid, free-to-play and online subscription. Free-to-play releases have no upfront game price and generate smaller per-player live-service revenue; subscription-style online games can add optional monthly memberships.
- Monthly online-game retention and organic player growth respond to game quality and community sentiment. Live-service updates cost money, improve stability and can bring players back.
- DLC can be developed as repeatable expansions. Development has an upfront cost; expansion purchases generate revenue, increase player activity and grow the fanbase.
- Subscription catalogue licensing offers a one-time fee for a 12-month placement on fictional Game Pass-style, PlayStation Plus-style or other catalogue services. Deals increase discovery and player activity; permanent console exclusives are not eligible.
- Digital piracy pressure begins in the later digital-distribution era. Cracked copies can reduce monthly revenue, with estimated losses tracked per game. Anti-piracy research has five upgrade levels and reduces (but does not eliminate) the risk and impact.
- Existing version-2 saves migrate with premium-game defaults and initialized live-service statistics.

## Announcements, reveals & release-date management
- Projects can be revealed at a studio showcase before launch, with no release date announced. Reveal history appears in Press & Shows and adds public hype.
- Once a project reaches Ready to ship, the studio can set a separate release date 1–6 months ahead.
- Final QA checks the estimated bug risk when the scheduled month arrives. Projects with too many expected launch bugs are automatically postponed by one month, incur extra testing/polish costs, and receive a small quality/bug-risk improvement.
- A postponed game remains under the studio's control; after its release window arrives and QA passes, the player can choose when to ship it.
- Existing version-2 saves remain compatible; announcement history and project scheduling fields are added as needed.

## Company identity and confidential projects expansion

- Rename the player-owned company from the Studio Overview. The company name is reflected in the date/header identity, game-cover branding, and future company news; renaming does not reset progress.
- Greenlight confidential projects and use automatically assigned internal codenames while they remain unannounced.
- Confidential projects carry a small monthly risk of industry rumours or leaks. Rumours and leaks are recorded in Press & Shows and the industry news feed, with different levels of exposure.
- Officially revealing a confidential project ends its secret status and moves it into the public announcements history. The reveal remains separate from setting a release date.
- Existing version-2 saves retain their company name and receive safe defaults for the new project visibility and press-history fields.

## Corporate groups, subsidiaries and IP security
- Establish specialist subsidiary studios with their own names and genre focus, then assign projects to them.
- Assign employees to subsidiary studios; new projects use that studio’s team by default.
- Concurrent projects create shared-staff and studio workload penalties, slowing production when teams are spread too thin.
- Register project intellectual property and upgrade the company legal/security programme.
- Confidential game leaks can create financial losses, reputation damage and industry headlines; registration and security investment reduce exposure and impact but do not guarantee prevention.
- Existing version-2 saves receive defaults for subsidiary and IP systems.

## Subsidiary leadership negotiations
- Subsidiary leadership can periodically request a larger monthly operating budget as production costs, hiring needs and retention pressures rise.
- Each request has a two-month response window. Approving it increases the studio's recurring upkeep and improves leadership loyalty.
- Refusing a request starts a two-month dispute. At its conclusion, the subsidiary may leave the parent company or split off as an independent studio.
- Ignoring a request until its deadline also risks the studio leaving or becoming independent. Projects are transferred back to the main studio if a subsidiary departs; a departure can also affect staff morale and company reputation.
- Existing version-2 saves receive safe defaults for subsidiary loyalty and negotiation state.

## Corporate empire expansion
- Open **Corporate Empire** to acquire established fictional studios with their own specialisations and franchise portfolios, or take over competing studios from the industry.
- Acquired studios join the subsidiary group and bring their intellectual properties into the corporate franchise library. Choose an owned franchise when greenlighting a new game project.
- Sell subsidiaries for an estimated sale price or merge one subsidiary into another, consolidating teams, projects, budgets and franchise ownership.
- Subsidiaries compete for discretionary capital using a performance case based on loyalty, project activity and progress. Every six months, the leading studio can win a corporate funding allocation.
- Operate as a publisher by funding independent developers with an advance in return for a negotiated share of simulated publishing revenue.
- Establish a global headquarters and open regional offices. Headquarters and offices have recurring costs; regional offices increase the reach of catalogue sales.
- Existing version-2 saves are migrated with an empty corporate empire state, preserving previous progress.

## Living global games industry expansion
- Independent game companies enter the market over time, with changing specialities, regions, finances, reputation and momentum.
- Competitors release games, grow into major studios, struggle financially, close down or get acquired by other industry players.
- The corporate empire can acquire active rival companies through the existing takeover flow.
- New console manufacturers emerge over the decades and announce original hardware generations with their own launch years and platform characteristics.
- Newly announced consoles become available for project targeting when their launch year arrives, and their manufacturers can offer licensing and exclusivity partnerships.
- Existing version-2 saves receive defaults for the living-industry simulation without resetting company progress.

## Additional validation for the living-industry expansion
- `node --check script.js` passed.
- The mock dashboard harness rendered Finance, Research, Industry, Portfolio, Press, Distribution, Subsidiaries and Corporate Empire.
- A 100-month simulation completed in the mock harness and confirmed the dynamic company and console hardware lists render in the Industry view.
- ZIP archive integrity was checked after packaging. Full visual browser playtesting remains outstanding.


## Usability refresh

The latest interface refresh reorganizes navigation into four collapsible groups (Play, Studio, World and Business), uses shorter labels, and improves mobile navigation. Existing game systems and destinations remain available. The release planner uses a single clear month-and-year choice with an explicit confirmation step; planned dates can still be changed before launch.
