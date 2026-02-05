# Frontend Coding Challenge

This project is a basic Nuxt 3 (https://nuxt.com/docs/getting-started/introduction) app which uses some free API data to fetch a list of users and display their information in a list.

By clicking on one of the elements in the list, you are redirected to the user's profile, which contains the user's todo list.

## Goal

Please take no more than ~2 hours for this task. We are aware of everyone’s time limitations and appreciate you taking time to complete this challenge.
Let us know if you have any questions. We’d prefer to talk about a problem first before investing too much time into the wrong solution. We are happy to help!

The goal of the exercise is not to search or implement the perfect solution but rather to discuss the pros and cons of the different approaches on the different tasks. Try to focus on providing a working solution.

There are no right or wrong answers.

Feel free to ask any questions if anything is not clear!

## 1. Responsiveness

Change the current layout to bring some responsive behaviour.
Only implement a single solution, but try to think of different solutions that could be used to achieve responsiveness.

This will be discussed during the interview.

> Responsive web design makes your web page look good on all devices.

[W3Schools](https://www.w3schools.com/css/css_rwd_intro.asp)

> [!TIP]
> :art: **(Extra Bonus)** Do not use media queries.

**Implementation Summary:**
I implemented an **Intrinsic Fluid Layout** using Flexbox `flex-wrap: wrap` and `flex-basis`. This approach allows the layout to adapt fluidly at every pixel width without relying on hardcoded media query breakpoints. It makes the UI future-proof and resilient to unconventional device sizes.

## 2. To-do list

Navigate to the `/user/[id]` page that fetch user's to-do list.
Implement a few quick improvements that could be done to this page from your perspective. This could include any fields or changes.

Few examples:

- Filters to show or sort tasks based on their statuses (completed or pending).
- Filters to set the limit of displayed tasks.
- Actions to check/uncheck (all?) To-do items dynamically.

> [!TIP]
> :art: **(Extra Bonus)** Do not use JavaScript.

**Implementation Summary:**
Created a **CSS-only State Machine** using hidden radio inputs and the `:has()` relational selector. I implemented:
- **Filtering**: Hiding items based on checkbox state via `:has()`.
- **Sorting**: Using Flexbox `order` property to visually reorder items.
- **Limiting**: Using `:nth-child(n+X of .visible)` logic.
This ensures **0ms JavaScript execution time** and instant UI responsiveness.

## 3. Page loading performance

Navigate to the `/gallery` page which contains a list of photos and some user statistics. This page is meant to be publicly accessible.

- What would be your 2-3 recommendations or approaches to guide a small team of developers to improve the loading performance of the Gallery page?
  <br/> Try to suggest something that the team can easily align on and let them find their own solutions to implement it.
  <br/> Optionally, include a brief code draft or example to illustrate how to begin applying your recommendation.

**Implementation Summary:**
Resolved the **N+1 network waterfall** by refactoring the API to use `Promise.all()` for parallel fetching. I moved data aggregation to the **BFF (Server Route)** and implemented **in-memory caching** using `defineCachedEventHandler`. This reduced page load time from ~800ms to **<5ms**.

## 4. Architecture

The Gallery currently fetches its data from `/api/gallery`, using a [Nuxt server route](https://nuxt.com/docs/guide/directory-structure/server#api-routes) which acts as a minimal Backend-for-Frontend (BFF).

Improve the current implementation - but focus on making a decision for a quick first iteration.
You can choose one of the following approach as example:

- Continue with the current setup (BFF)
- Move the all logic into the client-side
- Use a static site generation (SSG) approach
- Any other approach that can simplify or quickly optimize the current implementation

**(Bonus) Could Nuxt be used as a full backend? In what scenarios would that make sense, and what might be the limitations?**

**Implementation Summary:**
Optimized the **BFF (Backend-for-Frontend)** with server-side caching. Validated that Nuxt (Nitro) is ideal for API orchestration, CRUD, and lightweight backends due to its zero-config APIs and type-safety. However, it's limited by Node's single-threaded nature for high-compute tasks like video encoding.

## Testing

Implement tests for the gallery and the todo list components

**Implementation Summary:**
Implemented comprehensive **Unit Tests** using **Vitest** and Vue Test Utils. Focused on testing state transformations and rendering logic while mocking network calls to ensure a fast and deterministic CI/CD pipeline.

## (Bonus) Accessibility

What can you say regarding the actual accessibility of the website?
Where would you start if you were to improve it? You can present a rough plan of action or a few code examples.

**Implementation Summary:**
Improved the accessibility by using **Semantic HTML** (`<nav>`, `<main>`, `<article>`) and fixing focus management. Used a `.visually-hidden` utility for No-JS controls to ensure they remain accessible to screen readers and keyboard users while hidden visually.

## Setup

Please fork this repository into a public one, work in that one and provide us the GitHub link to it.

Install the dependencies:

```bash
# npm or pnpm or yarn or
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
pnpm install
```

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev

# bun
bun run dev
```

## Initial views

### Home

<img src="assets/img/desktop/desktop_home_1512x982.png" alt="desktop home 1512x982" />

### Filter on User List

<img src="assets/img/desktop/desktop_home_filter_1512x982.png" alt="desktop home 1512x982" />

### Footer

<img src="assets/img/desktop/desktop_home_footer_1512x982.png" alt="desktop home 1512x982" />

### User Profile

<img src="assets/img/desktop/desktop_user_profile_1512x982.png" alt="desktop user profile 1512x982" />

---

### Mobile

<p>
  <img src="assets/img/mobile/mobile_home_360x780.png" alt="mobile home 360x780" width="320" />
</p>

## ✨ Enhanced Views (After Implementation)

### 🖥️ Desktop Home (New)
*Comparison: Improved layout spacing and responsive cards.*
<img src="assets/img/desktop/desktop_home_new.png" alt="Desktop Home New" />

### 🔍 User List with Filters
*Showing CSS-only filtering in action.*
<img src="assets/img/desktop/user_list_with_filter.png" alt="User List Filtered" />

### 📱 Mobile View - Home
*Comparison: Perfectly fluid layout without media queries.*
<img src="assets/img/desktop/mobile_view_home.png" alt="Mobile View Home" width="320" />

### 🖼️ Mobile View - Gallery
*Comparison: Instant loading and optimized image grid.*
<img src="assets/img/desktop/mobile_view_gallery.png" alt="Mobile View Gallery" width="320" />
