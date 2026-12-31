# Jane Duru · Product portfolio

[**Try the demos**](https://www.janeduru.site/#studio) · [Products](https://www.janeduru.site/#products) · [Writing](https://www.janeduru.site/#writing) · [Hire me on Fiverr](https://www.fiverr.com/janeezy1) · [Book a call](https://www.janeduru.site/#contact)

I help businesses build software, automate operations, solve technical problems and improve customer experience. A customer has a receipt but the warehouse has no order. A salesperson gets the same lead twice. A new user gets stuck on the first screen. You can try each of those situations here.

## Interactive mobile work samples

I designed and built these three browser-based samples to show the experience from the first screen to a completed task. Click any screen to try it with example data.

| [Pocket Ledger](https://www.janeduru.site/mobile/pocket/index.html) | [Daybreak](https://www.janeduru.site/mobile/daybreak/index.html) | [Form & Field](https://www.janeduru.site/mobile/form-field/index.html) |
| --- | --- | --- |
| [![Pocket Ledger cash flow and recent expenses](public/mobile/screens/pocket-1.jpg)](https://www.janeduru.site/#studio-pocket) | [![Daybreak wellness treatments and classes](public/mobile/screens/daybreak-1.jpg)](https://www.janeduru.site/#studio-daybreak) | [![Form and Field furniture and homeware shop](public/mobile/screens/form-field-1.jpg)](https://www.janeduru.site/#studio-form-field) |
| Add an expense and check the remaining budget. | Book a visit and move it to a new time. | Save a favourite and take it through checkout. |
| [Source](public/mobile/pocket/) · [Budget](public/mobile/screens/pocket-2.jpg) · [Goals](public/mobile/screens/pocket-3.jpg) | [Source](public/mobile/daybreak/) · [Booking](public/mobile/screens/daybreak-2.jpg) · [Visits](public/mobile/screens/daybreak-3.jpg) | [Source](public/mobile/form-field/) · [Product](public/mobile/screens/form-field-2.jpg) · [Bag](public/mobile/screens/form-field-3.jpg) |

**[Open the screenshot designer](https://www.janeduru.site/#studio-design)** · Choose any of the nine app screens, change the headline and colours, and export a launch poster, an app listing graphic or a social post as a PNG. [React and Canvas source](src/components/MobileShowcase.js)

## Websites and business tools

The demos use sample data. They simulate purchases, payments, reservations and customer messages. No sign-in is required.

| Try it | What to do | Source |
| --- | --- | --- |
| [Zesto](https://www.janeduru.site/demos/index.html#zesto) | Build a six-pack, change the mix and check the cart total. | [Storefront](public/demos/demos/zesto.html) |
| [Lume](https://www.janeduru.site/demos/index.html#lume) | Choose a table, change the party size and edit the reservation. | [Reservations](public/demos/demos/lume.html) |
| [Orbit Commerce](https://www.janeduru.site/apps/orbit/index.html) | Create an order and see how it changes inventory. | [Retail dashboard](public/apps/orbit/) |
| [Northstar](https://www.janeduru.site/apps/northstar/index.html) | Assign a task, set its priority and move it across the project board. | [Project board](public/apps/northstar/) |
| [Atlas Living](https://www.janeduru.site/apps/atlas/index.html) | Open a maintenance request, assign it and mark it resolved. | [Property dashboard](public/apps/atlas/) |

## Sales, payments and support

| Try it | What to do | Source |
| --- | --- | --- |
| [Relay](https://www.janeduru.site/demos/index.html#relay) | Submit a lead twice. Retry a failed alert without duplicating the contact. | [Lead routing](public/demos/demos/relay.html) |
| [Trace](https://www.janeduru.site/demos/index.html#trace) | Find a missed payment update and replay the webhook safely. | [Payment investigation](public/demos/demos/trace.html) |
| [Order Check](https://www.janeduru.site/demos/index.html#orders) | Compare paid orders with warehouse receipts and export the exceptions. | [Reconciliation](public/demos/demos/orders.html) |
| [Inbox Pilot](https://www.janeduru.site/demos/index.html#inbox) | Inspect a ticket classification and override the suggested route. | [Browser classifier](public/demos/demos/inbox.html) |
| [Sales follow-up](https://www.janeduru.site/mobile/sales/index.html) | Change who can approve a purchase and see how the follow-up email changes. | [Sales discovery](public/mobile/sales/) |
| [Support playbook](https://www.janeduru.site/mobile/support/index.html) | Compare the help article, internal runbook and customer reply for a failed invite. | [Technical writing](public/mobile/support/) |
| [The Riddle Playground onboarding](https://www.janeduru.site/demos/index.html#play) | Compare two welcome screens and try the first riddle. | [UX writing sample](public/demos/demos/play.html) |
| [Relay in motion](https://www.janeduru.site/demos/index.html#video) | Watch a 24-second explanation of duplicate detection and recovery. | [Animation and audio](examples/relay-motion/) |

## Products

I co-founded Zemio Labs. These are our publicly announced projects, with links to the product pages and release updates. The production repositories remain private.

| Product | Status | What it does |
| --- | --- | --- |
| [The Riddle Playground](https://www.janeduru.site/#products-riddle) | Launching soon | Play ahead of launch with Big Head and Side Eye and explore the books. |
| [AfterFight](https://www.janeduru.site/#products-afterfight) | Next in development | Help couples return to a difficult conversation after an argument. |
| [Runveriq](https://www.janeduru.site/#products-runveriq) | Planned | Show developers where repeated AI coding attempts are costing them money. |
| [Translation app](https://www.janeduru.site/#products-translator) | Working title | Help people communicate across languages in everyday conversations. |
| [I Affirm It Now](https://www.janeduru.site/#products-affirm) | [Channel live](https://www.youtube.com/@iaffirmitnow) · App planned | Bring music and affirmations into a daily routine. |
| [Ohh](https://www.janeduru.site/#products) | Retired | Previously released on iOS and Android. |

## Run the projects

To run the mobile, web and workflow examples without installing the React site, serve the public directory from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Open [the demo gallery](http://127.0.0.1:8000/demos/index.html), [Pocket Ledger](http://127.0.0.1:8000/mobile/pocket/index.html) or [Orbit Commerce](http://127.0.0.1:8000/apps/orbit/index.html). Use the React site for the full portfolio, product pages and template editor.

```sh
npm install
npm start
```

Open [the React studio](http://localhost:3000/#studio). Run `npm run test:studio` for the standalone app workflow tests and `npm run build` for the production bundle. The [studio](src/components/Studio2026.js) and [mobile showcase](src/components/MobileShowcase.js) render the galleries. The [source links](src/components/ProjectSource.js) point to the public examples only.
