# Sauce Demo End-to-End Test Plan

## Application Overview

End-to-end test plan for Sauce Demo (https://www.saucedemo.com). Covers login scenarios, inventory interactions, cart and checkout flows, user-variant behaviors (locked/problem/performance users), sorting/filtering, error handling, and accessibility and performance checks. Assumes fresh browser state for each scenario.

## Test Scenarios

### 1. SauceDemo Core Flows

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login - Happy Path

**File:** `tests/sauce.login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page loads with Username, Password inputs and Login button
  2. Enter username 'standard_user' and password 'secret_sauce' and click Login
    - expect: User is redirected to inventory page
    - expect: Page shows heading 'Products' and product list is visible

#### 1.2. Login - Locked Out User (Negative)

**File:** `tests/sauce.login.locked.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page visible
  2. Enter username 'locked_out_user' and password 'secret_sauce' and click Login
    - expect: Login fails
    - expect: An error message indicates the user is locked out
    - expect: User remains on login page

#### 1.3. Login - Problem User (Visual Verification)

**File:** `tests/sauce.login.problem.spec.ts`

**Steps:**
  1. Login with 'problem_user' / 'secret_sauce'
    - expect: Login succeeds and inventory loads
  2. Inspect product images and thumbnails
    - expect: Some images may be incorrect or broken (as expected for problem_user)
    - expect: UI still functional despite image issues

#### 1.4. Login - Performance Glitch User (Load/Latency)

**File:** `tests/sauce.login.performance.spec.ts`

**Steps:**
  1. Login with 'performance_glitch_user' / 'secret_sauce'
    - expect: Page may load slowly but should eventually display inventory
  2. Measure time-to-interactive for inventory
    - expect: Acceptable threshold defined (e.g., < 10s) or report as performance regression if exceeded

#### 1.5. Inventory - Add and Remove Single Item

**File:** `tests/sauce.cart.addremove.spec.ts`

**Steps:**
  1. Login as 'standard_user'
    - expect: Inventory visible
  2. Click 'Add to cart' on the first product
    - expect: Cart badge increments to 1
    - expect: Button changes to 'Remove' for that product
  3. Click 'Remove' on the same product
    - expect: Cart badge decrements to 0
    - expect: Button returns to 'Add to cart'

#### 1.6. Cart - Multiple Items and Persistence

**File:** `tests/sauce.cart.persistence.spec.ts`

**Steps:**
  1. Add 3 distinct products to cart
    - expect: Cart badge shows 3 items
  2. Navigate to cart page
    - expect: All 3 items present with correct names and prices
  3. Reload the page
    - expect: Cart still contains the 3 items (session persistence)

#### 1.7. Checkout - Happy Path

**File:** `tests/sauce.checkout.happy.spec.ts`

**Steps:**
  1. With items in cart, click Checkout
    - expect: Checkout: Your Information page displays with First Name, Last Name, Postal Code inputs
  2. Fill in 'First Name','Last Name','Postal Code' and continue
    - expect: Overview page shows itemized list with correct total (including tax)
  3. Finish checkout
    - expect: Success page displays confirmation text 'THANK YOU FOR YOUR ORDER' or similar
    - expect: Cart badge resets to 0 after completion

#### 1.8. Checkout - Validation Errors

**File:** `tests/sauce.checkout.validation.spec.ts`

**Steps:**
  1. Click Checkout without filling required fields
    - expect: Validation errors shown for missing fields; cannot proceed
  2. Fill only some fields and attempt to continue
    - expect: Validation prevents progression and highlights missing fields

#### 1.9. Product Details and Sorting

**File:** `tests/sauce.product.details.sort.spec.ts`

**Steps:**
  1. From inventory, open product details for a sample product
    - expect: Product details page shows title, description, price and 'Add to cart' control
  2. Use the sort dropdown to change sort order (e.g., Price low to high)
    - expect: Product list reorders to match the selected sort criteria

#### 1.10. Logout and Session Handling

**File:** `tests/sauce.logout.spec.ts`

**Steps:**
  1. Open the sidebar menu and click 'Logout'
    - expect: User is returned to the login page
    - expect: Session cookies/local storage cleared; accessing inventory redirects to login

#### 1.11. Accessibility - Basic Checks

**File:** `tests/sauce.accessibility.spec.ts`

**Steps:**
  1. Run basic keyboard navigation (tab order) on login and inventory pages
    - expect: All interactive controls reachable by keyboard and focus visible
  2. Check for alt text on product images
    - expect: All product images have non-empty alt attributes or accessible names

#### 1.12. Negative - Invalid Credentials

**File:** `tests/sauce.login.invalid.spec.ts`

**Steps:**
  1. Attempt login with random invalid username/password
    - expect: Login fails and a proper error message is shown; no redirect occurs
