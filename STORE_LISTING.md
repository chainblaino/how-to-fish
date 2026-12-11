# App Store listing: Tide & Tackle

Draft text for App Store Connect. Everything here can be changed before you
paste it in. Character counts are Apple's limits.

---

## App Information (App Store Connect → App Information)

| Field | Value |
|---|---|
| Name (30) | **Tide & Tackle: Fishing Game** (27) |
| Subtitle (30) | **Saltwater, Bass & Ice Sim** (25) |
| Primary category | **Games**, subcategory **Simulation** |
| Secondary category | **Games**, subcategory **Sports** |
| Privacy Policy URL | https://chainblaino.github.io/tide-tackle/privacy.html |

The subtitle covers the biggest searches ("saltwater fishing", "bass fishing",
"ice fishing", "fishing sim") without repeating "fishing" or "game", which are
already in the name. Apple counts words from the name, subtitle and keywords
together, so nothing needs repeating.

Other subtitles you considered, if you change your mind:

- `Boat, Lure & Tournament Sim` (27)
- `Saltwater, Ice & Boat Angler` (28)
- `Co-op Tournaments & Big Catch` (29)
- `Cast, Catch & Upgrade Boats` (27)

---

## Version 1.0 page (App Store Connect → iOS App → 1.0)

### Promotional Text (170)

> Over 100 fish, 7 regions and a Kraken. Cast from the beach, the boat or a hole in the ice, then take on friends in live tournaments.

(132 characters. You can change this any time without a new app version.)

### Keywords (100)

```
fish,angler,boat,lure,tournament,offshore,shark,trout,marlin,reel,bait,lake,fly,kraken,multiplayer
```

(98 characters. Commas, no spaces. Words already in the name or subtitle are
left out on purpose: tide, tackle, fishing, game, saltwater, bass, ice, sim.)

### Description (4000)

> Grab your rod, fire up the boat and head out with Captain Clancy. Tide & Tackle is a fishing adventure with over 100 species to catch, from bluegill in a Midwest pond to blue marlin far offshore.
>
> TWO WORLDS, SEVEN REGIONS
> • Saltwater: fish the Inshore flats, the Nearshore reefs and the deep Offshore.
> • Freshwater: explore the Midwest, the Southern swamps, the Northern lakes and the Mountains.
> • Every species has its own spots, seasons and favorite baits. Clancy's fish finder tells you what's biting where.
>
> REAL TECHNIQUES
> • 14 fishing methods, each with its own tackle: corks, jigs, trolling, fly fishing and more.
> • Surf fish from the beach, where every bite is a shark.
> • Ice fish the frozen Northern lakes in winter: drop a jig down the hole and watch the flasher.
> • Set the hook at the right moment, then fight the fish without snapping your line.
>
> LEGENDS AND MONSTERS
> • Hunt legendary fish, rare Ultra Legendaries and glowing Shimmer fish.
> • A rich developer wants hotels on every shore. Defeat his crew one by one in boat battles, loading your cannon with every fish you land.
> • Face the Sea Serpent and the Kraken in the open sea.
>
> BUILD YOUR LEGEND
> • Upgrade your rod, reel, line and boat, from a kayak to the Black Marlin Speedboat.
> • Prestige each world to earn permanent bonuses and new pets that ride along with you.
> • Decorate your own home, mount your best catches on trophy plaques and invite friends over.
> • Daily quests from Clancy and challenges from fishing rivals in every region.
>
> FISH WITH FRIENDS
> • Daily Tournaments against other anglers.
> • Host or join lobbies with your own rules, with prize pools paid by the game.
> • Fish together in co-op, or go head to head in a friend challenge.
>
> Tide & Tackle is free to play. Rubies, the premium currency, can be earned in tournaments and quests or bought in the app. Watching a short ad is always optional.
>
> Questions? Email tideandtacklefishing@gmail.com.

(About 2,000 characters.)

### Support URL

https://chainblaino.github.io/tide-tackle/support.html

### Marketing URL (optional)

Leave blank, or use https://chainblaino.github.io/tide-tackle/ (the web
version of the game).

### Copyright

`2026` followed by your name as it appears on your Apple Developer account
(or your company name, if you publish as a business).

---

## Age Rating (App Store Connect → App Information → Age Rating)

Apple's questionnaire. Answer:

| Question | Answer | Why |
|---|---|---|
| Cartoon or fantasy violence | **Infrequent/Mild** | Boss boat battles with cannons, snowballs |
| Realistic violence | None | |
| Prolonged graphic or sadistic violence | None | |
| Profanity or crude humor | None | |
| Mature or suggestive themes | None | |
| Horror or fear themes | None | Sea Serpent and Kraken are cartoon bosses |
| Medical or treatment information | None | |
| Alcohol, tobacco or drug use or references | None | |
| Sexual content or nudity | None | |
| Simulated gambling | **None** | No player wagers since the prize pool change; nothing random is sold for money |
| Contests | **Infrequent/Mild** if asked | Tournaments with in-game prizes only |
| Unrestricted web access | No | The privacy link opens in the browser, but there's no in-app web browsing |
| User-generated content | **Yes**, if asked | Usernames and decorated homes are visible to other players |
| Messaging and chat | No | No chat |
| Advertising | **Yes** | Optional rewarded ads |
| In-app purchases | **Yes** | Ruby packs |
| Age assurance / parental controls | No | |

Expected rating: **9+**.

---

## App Privacy (App Store Connect → App Privacy)

Answer **Yes, we collect data**. Declare these types:

| Data type | Used for | Linked to the user? | Used for tracking? |
|---|---|---|---|
| Contact Info → **Email Address** | App Functionality | Yes | No |
| Identifiers → **User ID** | App Functionality | Yes | No |
| Identifiers → **Device ID** (advertising ID, only if allowed) | Third-Party Advertising | No | **Yes** |
| Purchases → **Purchase History** | App Functionality | Yes | No |
| User Content → **Gameplay Content** | App Functionality | Yes | No |
| User Content → **Other User Content** (username, home) | App Functionality | Yes | No |
| Usage Data → **Advertising Data** | Third-Party Advertising | No | **Yes** |
| Usage Data → **Product Interaction** | Third-Party Advertising, Analytics | No | No |
| Location → **Coarse Location** | Third-Party Advertising | No | No |
| Diagnostics → **Crash Data**, **Performance Data** | Analytics | No | No |

The last four come from Google AdMob, not the game itself. Before you submit,
compare them with Google's current list: search "AdMob data disclosure Apple
App Privacy". Google publishes exactly what to declare and it changes from time
to time. The game itself has no analytics and no chat.

---

## App Review Information

**Sign-in required:** Yes. Make a test account in the game (for example
username `applereview`) and put its username and password here. Don't put it
in this file.

**Notes:**

> Tide & Tackle can be played as a guest (tap "Play as guest" on the login screen) or with an account. Online features (friends, tournaments, lobbies) need an account; please use the test account above.
>
> In-app purchases: tap the ruby counter at the top of the screen to open the ruby store. The five consumable ruby packs are there.
>
> Ads: rewarded ads are optional. They're offered in the ruby store ("5 free rubies"), in the shop ("Ad +200") and on the retry screen after losing a fish fight.
>
> Multiplayer: Daily Tournaments fill any empty seats with computer players after 30 seconds, so a match can be tested alone.
>
> Account deletion: Settings → Saves & account → Delete my account.

---

## Screenshots

Apple needs at least 3 for each size (up to 10). Same scenes for both sizes:

- **iPhone 6.9"**: 1320 × 2868 (or 1290 × 2796)
- **iPad 13"**: 2064 × 2752 (or 2048 × 2732)

Suggested scenes:

1. Fighting a big saltwater fish (marlin or shark)
2. Ice fishing through the hole with the flasher
3. A legendary or Shimmer fish catch card
4. A boss battle with the cannon
5. Your decorated home with trophy plaques and pets
6. A live tournament with other anglers
7. Clancy's fish finder
