# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):
- none

## Week 2
- Tool(s):
- none

## Week 3
- Tool(s):
- none

## Week 4
- Tool(s):
  - Claude 
- What I asked:
  - How to move the Week 3 fetch, loading and error logic into a custom hook (useVendors)
  - How to build useLocalStorage with try/catch so the cart survives a refresh
  - How to move the cart into a Context (CartProvider and useCart) and remove the cart props
  - How to set up React Router with a Layout and Outlet, a dynamic vendor/:id page, a cart page, an orders page and a 404 page
  - How to use useNavigate to go to /orders after checkout
  - How to build my personal feature (filter by category in the URL with useSearchParams)
- What I kept or changed:
  - Kept the hook, context and route structure from the lab sheet
  - Changed Header, VendorCard and MenuList to use NavLink, Link and useCart instead of props
  - Changed CartItem and CheckoutForm to match my own cart shape (a flat item with qty) and finished the TODOs myself
  - Added CSS for the links and the category filter chips
  - Tested direct URLs, refresh and the not found pages in the browser
- One thing the AI got wrong:
  - The AI first wrote CartProvider before it saw my CartItem and CartPage. My starter files used a different cart shape ({ item, qty }) and a different way of changing quantity (-1), so the first code did not fit. The AI then rewrote CartItem, CartPage and CheckoutForm to match.

  ## Week 5

**Tool:** Claude

**What I asked:** Help fixing a React error on the Orders page, understanding Git errors, and adding orders to Firebase.

**What the AI gave me:**
- Found the cause of "Cannot read properties of undefined" in OrdersPage.jsx (old orders saved in localStorage with a different shape).
- Gave me safe code with `?.` and `?? []` so the page does not crash.
- Showed me how to connect my folder to my GitHub repo (`git init`, `git remote add`, `git fetch`, `git reset`).
- Explained the difference between a commit and a tag.
- Suggested code to save orders in Firestore.

**What I used and what I changed:**
- I used the safe `OrdersPage.jsx` fix and the Git commands.
- I did not keep the Firestore orders code, because saving orders in Firestore is Lab 6 work. I put CartProvider.jsx back to the localStorage version.

**What the AI got wrong:**
- It first guessed the wrong field name (`items` instead of `lines`) before I showed my real code.
- It assumed my orders were in Firestore when they were in localStorage.

**What I learned:** Old data saved in localStorage can crash a page when the data shape changes. A Git tag is a bookmark that I must create and push myself.

## Week 6

**Tool:** Claude

**What I asked:**
- Help with the Lab 6 Firestore code (vendors, menus, orders)
- Code for fixing some of my personal feature, filter by category, using a Firestore where query
- Help fixing errors

**What I kept or changed:**
- I used the services layer and onSnapshot hooks from the lab sheet
- I gave the AI my vendors.json, and the filter buttons were changed to use each shop's own categories
- I chose the pill style for the filter buttons from my own design 
- I decided that my own shop should appear first on the home page
- I tested the filter in the browser and in the Firestore console

**What the AI got wrong:**
- It first gave me guessed code before I shared the lab sheet
- It used a fixed category list that did not match my shops

**Bug I hit:** "Failed to resolve import ../hooks/useVendor.js" because I had not created the file yet. The vendors page was empty until I ran /seed.

## Week 7

- **Tool used:** Gemini
- **What I asked:** I asked for help syncing newly added menu categories to the stall's `categories` array for my filter-by-category feature, guidance on setting up the Firebase Rules Playground simulations, and help fixing two bugs: a permissions error when logging out and a blank screen on `VendorPage`.
- **What I kept and verified:** I kept the `arrayUnion` update inside `addMenuItem` so new categories appear in the student filter bar, and restored `const categories = vendor.categories ?? []` in `VendorPage.jsx`. I tested the category filter with new items in the browser and ran the read/write checks in the Rules Playground.
- **What needed fixing:** `categories` was accidentally removed in `VendorPage.jsx` during an edit, causing a `ReferenceError` until I added it back. I also had to publish the updated `firestore.rules` in the Firebase Console so logged-out users could still view approved stalls.

## Week 8

- **Tools used:** Gemini
- **What I asked:** I asked for guidance on optimizing re-renders with `memo`, `useCallback`, and `useMemo`, setting up lazy-loaded routes with `React.lazy` and `Suspense`, configuring Vitest with React Testing Library to test `validateCheckout`, `MenuItemCard`, `ProtectedRoute`, and my Digit 1 category filter helper, and deploying to Firebase Hosting.
- **What I kept or changed:** I kept the `memo` wrapper on `MenuItemCard`, the `useCallback`/`useMemo` memoization in `CartProvider`, the lazy imports in `App.jsx`, and the 11 Vitest unit/component tests, while keeping my existing `CheckoutForm` markup, Mahallah list, and `VendorPage` URL-param category filtering structure intact.
- **One thing the AI got wrong:** It initially assumed a different `CheckoutForm` structure (with extra fields and different labels) and a local `package.json` `"deploy"` script before inspecting my actual files, so I had to align the code with my existing component props and run `npm run build` and `firebase deploy` directly.

## Week 9

- **Tools used:** Gemini
- **What I asked:** I asked for guidance on structuring the `public/sw.js` service worker lifecycle (`install`, `activate`, `fetch`), setting up the `beforeinstallprompt` cleanup in `useInstallPrompt`, and adding the `no-cache` header for `/sw.js` in `firebase.json`.
- **What I kept or changed:** I kept the cache-first / network-first strategy, the `/__/` auth bypass, and the `useInstallPrompt` listener cleanup, while keeping my existing `Header.jsx` layout, `index.css` styles, and setting up the `manifest.webmanifest` shortcut to match my Digit 1 category filter (`/?cat=Rice`).
- **One thing the AI got wrong:** It initially gave partial code snippets without checking my existing `index.html`, `Header.jsx`, `index.css`, and `firebase.json` files first, so I had to align the changes with my actual repo structure before building and testing offline.

## Week 10
- Tool(s):
- none

## Week 11

- **Tools used:** Gemini
- **What I asked:** I asked for full-file Lab 11 updates to turn on Firestore offline persistence (`persistentLocalCache` with `persistentMultipleTabManager`), create `useOnlineStatus` with `useSyncExternalStore`, add `OfflineBanner`, disable login and register offline, handle non-blocking offline writes with `hasPendingWrites` and `fromCache` in orders and `MenuManager`, and add the `OfflineBanner` unit test.
- **What I kept or changed:** I applied all updates across `firebase.js`, `orders.js`, `useMyOrders.js`, `LoginPage.jsx`, `RegisterPage.jsx`, `HomePage.jsx`, `CartPage.jsx`, `OrdersPage.jsx`, `MenuManager.jsx`, `Layout.jsx`, and `index.css`, and kept my Digit 1 category filter working offline from the Firestore cache.
- **One thing the AI got wrong:** It initially tried to update files one by one before I finished pasting all of them, and included inline citation tags alongside code blocks, which I asked it to stop doing before completing the updates.

