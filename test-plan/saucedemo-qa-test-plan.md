# SauceDemo - QA Test Plan

## Application Overview

Manual and Playwright QA coverage for https://www.saucedemo.com/. The plan covers login, inventory, cart, checkout, navigation, session behavior, and security. Live browser exploration was blocked by navigation permission, so live-only UI details are marked for confirmation.

## Test Scenarios

### 1. Login Module

**Seed:** `e2e/seed.spec.ts`

#### 1.1. TC_LOGIN_001 - Valid standard user login

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/
    - expect: The login page loads at the SauceDemo root URL.
    - expect: Username and Password fields and the Login button are visible.
  2. Enter standard_user in Username and secret_sauce in Password.
    - expect: Both fields accept the entered values.
  3. Click Login.
    - expect: The user is redirected to the inventory page.
    - expect: No login error is displayed.

#### 1.2. TC_LOGIN_002 - Locked out user login

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Open the login page and enter locked_out_user and secret_sauce.
    - expect: The credentials are accepted in the fields.
  2. Click Login.
    - expect: Login fails and an error message identifies that the user is locked out.
    - expect: The inventory page is not displayed.

#### 1.3. TC_LOGIN_003 - Invalid username

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Enter an unknown username and secret_sauce.
    - expect: The fields retain the entered values until submission.
  2. Click Login.
    - expect: A clear authentication error is displayed.
    - expect: The inventory page is not displayed.

#### 1.4. TC_LOGIN_004 - Invalid password

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Enter standard_user and an incorrect password.
    - expect: The password field remains masked.
  2. Click Login.
    - expect: A clear authentication error is displayed.
    - expect: The inventory page is not displayed.

#### 1.5. TC_LOGIN_005 - Empty credentials

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Leave both fields empty and click Login.
    - expect: A validation error for a missing username is displayed.
    - expect: Login is not successful.

#### 1.6. TC_LOGIN_006 - Username only

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Enter standard_user, leave Password empty, and click Login.
    - expect: A validation error for a missing password is displayed.
    - expect: Login is not successful.

#### 1.7. TC_LOGIN_007 - Password only

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Leave Username empty, enter secret_sauce, and click Login.
    - expect: A validation error for a missing username is displayed.
    - expect: Login is not successful.

#### 1.8. TC_LOGIN_008 - Whitespace credential handling

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Enter whitespace in Username and Password, then click Login.
    - expect: The application does not authenticate the whitespace values.
    - expect: A clear authentication or validation error is displayed. Confirmation of trimming behavior is required.

#### 1.9. TC_LOGIN_009 - Error dismissal

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Submit invalid credentials and note the error state.
    - expect: An error is visibly displayed.
    - expect: The app provides an available mechanism to dismiss the error if observed.
  2. Dismiss the error if available.
    - expect: The error disappears and the login fields remain usable.

#### 1.10. TC_LOGIN_010 - Supported problem-user account

**File:** `test-plan/saucedemo-login.spec.ts`

**Steps:**
  1. Log in with problem_user and secret_sauce.
    - expect: Authentication completes if this demo account is available.
    - expect: Any inventory or image issue is recorded without assuming it is a pass or defect.

### 2. Inventory Module

**Seed:** `e2e/seed.spec.ts`

#### 2.1. TC_INV_001 - Inventory page loads after login

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Log in as standard_user.
    - expect: The inventory page loads.
    - expect: The page displays product names and an Add to cart control for products.

#### 2.2. TC_INV_002 - Add a product to cart

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Click the Add to cart control for the first product.
    - expect: The control changes to Remove.
    - expect: The cart badge updates to 1 item.

#### 2.3. TC_INV_003 - Remove a product from inventory

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Add a product, then click its Remove control.
    - expect: The cart badge decrements or disappears.
    - expect: The control changes back to Add to cart.

#### 2.4. TC_INV_004 - Add multiple products

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Add two or more products.
    - expect: The cart badge shows the correct item count.
    - expect: Each selected product shows Remove.

#### 2.5. TC_INV_005 - Sort inventory by name A to Z

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Select Name (A to Z) from the sorting control.
    - expect: Products are ordered alphabetically from A to Z.

#### 2.6. TC_INV_006 - Sort inventory by name Z to A

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Select Name (Z to A) from the sorting control.
    - expect: Products are ordered alphabetically from Z to A.

#### 2.7. TC_INV_007 - Sort inventory by price low to high

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Select Price (low to high) from the sorting control.
    - expect: Products are ordered by ascending displayed price.

#### 2.8. TC_INV_008 - Sort inventory by price high to low

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Select Price (high to low) from the sorting control.
    - expect: Products are ordered by descending displayed price.

#### 2.9. TC_INV_009 - Open product details

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Click a product name or image.
    - expect: The user is taken to the product details page.
    - expect: The details page shows the selected product name and price.

#### 2.10. TC_INV_010 - Return from product details

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Open a product detail page and click Back to products.
    - expect: The inventory page is displayed.
    - expect: Cart state is preserved.

#### 2.11. TC_INV_011 - Performance glitch user behavior

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. Log in with performance_glitch_user and secret_sauce.
    - expect: Authentication and navigation complete, with delays recorded.
    - expect: The test result is based on acceptable timing limits; no timing limit is assumed by this plan.

#### 2.12. TC_INV_012 - UI layout and responsiveness

**File:** `test-plan/saucedemo-inventory.spec.ts`

**Steps:**
  1. View inventory at desktop and supported mobile viewport sizes.
    - expect: Product cards, controls, navigation, and cart remain usable and visible.
    - expect: No overlapping or inaccessible controls are introduced.

### 3. Cart Module

**Seed:** `e2e/seed.spec.ts`

#### 3.1. TC_CART_001 - Open cart with no items

**File:** `test-plan/saucedemo-cart.spec.ts`

**Steps:**
  1. Log in and open the cart without adding products.
    - expect: The cart page opens.
    - expect: An empty cart state is displayed or no item rows are present.

#### 3.2. TC_CART_002 - Cart displays selected product

**File:** `test-plan/saucedemo-cart.spec.ts`

**Steps:**
  1. Add one product and open the cart.
    - expect: The cart shows the selected product name, description, price, and quantity.

#### 3.3. TC_CART_003 - Remove product from cart

**File:** `test-plan/saucedemo-cart.spec.ts`

**Steps:**
  1. Add a product, open the cart, and click Remove.
    - expect: The product is removed.
    - expect: The cart badge is updated correctly.

#### 3.4. TC_CART_004 - Continue shopping

**File:** `test-plan/saucedemo-cart.spec.ts`

**Steps:**
  1. Open the cart and click Continue Shopping.
    - expect: The inventory page opens.
    - expect: Previously selected cart items remain in the cart.

#### 3.5. TC_CART_005 - Proceed to checkout

**File:** `test-plan/saucedemo-cart.spec.ts`

**Steps:**
  1. Add at least one product and click Checkout from the cart.
    - expect: The checkout information form is displayed.

#### 3.6. TC_CART_006 - Browser back preserves cart state

**File:** `test-plan/saucedemo-cart.spec.ts`

**Steps:**
  1. Add a product, open the cart, then use browser Back.
    - expect: The inventory page is restored.
    - expect: The product remains selected and the cart count is preserved.

### 4. Checkout Module

**Seed:** `e2e/seed.spec.ts`

#### 4.1. TC_CHECKOUT_001 - Complete valid checkout

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Add the Sauce Labs Backpack, open cart, and click Checkout.
    - expect: The checkout information page opens.
  2. Enter valid first name, last name, and postal code; click Continue.
    - expect: The checkout overview is displayed with item and totals.
  3. Click Finish.
    - expect: The order confirmation page displays Thank you for your order!.
    - expect: The user can access Back Home if available.

#### 4.2. TC_CHECKOUT_002 - Missing first name

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Open checkout, leave First Name empty, enter valid Last Name and Zip, and click Continue.
    - expect: An error requiring First Name is displayed.
    - expect: Checkout does not advance.

#### 4.3. TC_CHECKOUT_003 - Missing last name

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Open checkout, enter First Name, leave Last Name empty, enter Zip, and click Continue.
    - expect: An error requiring Last Name is displayed.
    - expect: Checkout does not advance.

#### 4.4. TC_CHECKOUT_004 - Missing postal code

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Open checkout, enter valid names, leave Zip/Postal Code empty, and click Continue.
    - expect: An error requiring Postal Code is displayed.
    - expect: Checkout does not advance.

#### 4.5. TC_CHECKOUT_005 - All checkout fields empty

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Open checkout and click Continue with all fields empty.
    - expect: A missing First Name error is displayed.
    - expect: No checkout overview is shown.

#### 4.6. TC_CHECKOUT_006 - Checkout form whitespace values

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Enter only whitespace into one or more checkout fields and click Continue.
    - expect: The application behavior is recorded as validation or accepted input; trimming requirements need live confirmation.
    - expect: No unvalidated real order is assumed successful.

#### 4.7. TC_CHECKOUT_007 - Cancel checkout information

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Open checkout information and click Cancel.
    - expect: The user returns to the cart page.
    - expect: Cart items remain selected.

#### 4.8. TC_CHECKOUT_008 - Cancel from checkout overview

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Complete the information page, then click Cancel on the overview.
    - expect: The user returns to the inventory or cart page as implemented by the application.
    - expect: Any cart state remains consistent.

#### 4.9. TC_CHECKOUT_009 - Overview totals and item data

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Add one or more products and advance to checkout overview.
    - expect: The overview shows each selected item and quantity.
    - expect: Item total, tax, and total labels are displayed consistently.
  2. Calculate the item total and tax independently.
    - expect: The displayed arithmetic matches the selected products and the demo application's tax policy, which requires live verification.

#### 4.10. TC_CHECKOUT_010 - Back Home after completion

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Complete checkout and click Back Home.
    - expect: The inventory page opens.
    - expect: The cart count is reset.

#### 4.11. TC_CHECKOUT_011 - Refresh checkout overview

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Advance to checkout overview and refresh the page.
    - expect: The application does not expose an inconsistent order state.
    - expect: Observed behavior is recorded because refresh behavior requires live confirmation.

#### 4.12. TC_CHECKOUT_012 - Checkout with multiple products

**File:** `test-plan/saucedemo-checkout.spec.ts`

**Steps:**
  1. Add three products and complete checkout with valid information.
    - expect: The overview includes all selected products.
    - expect: The order can finish successfully.
    - expect: The confirmation page is shown.

### 5. Navigation and Security

**Seed:** `e2e/seed.spec.ts`

#### 5.1. TC_SECURITY_001 - Direct inventory access without login

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Without logging in, open /inventory.html directly.
    - expect: The application prevents unauthenticated access and redirects or shows an authorization error.

#### 5.2. TC_SECURITY_002 - Direct cart access without login

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Without logging in, open /cart.html directly.
    - expect: The application prevents unauthenticated access and redirects or shows an authorization error.

#### 5.3. TC_SECURITY_003 - Direct checkout access without login

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Without logging in, open /checkout-step-one.html directly.
    - expect: The application prevents unauthenticated access and redirects or shows an authorization error.

#### 5.4. TC_NAV_001 - Logout from menu

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Log in and open the side menu.
    - expect: A Logout option is available.
  2. Click Logout.
    - expect: The user returns to the login page.
    - expect: A subsequent inventory URL cannot be accessed without login.

#### 5.5. TC_NAV_002 - About menu link

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Log in and open the side menu.
    - expect: The menu opens and exposes available links.
  2. Click About if it is visible.
    - expect: The application navigates to the intended About destination or displays an external navigation state.

#### 5.6. TC_NAV_003 - Reset App State

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Add one or more products, open the menu, and activate Reset App State.
    - expect: Demo cart state is reset if this action is available.
    - expect: The inventory Add to cart state and cart badge return to the initial state.

#### 5.7. TC_NAV_004 - Close menu

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Open the side menu and activate its close control.
    - expect: The menu closes.
    - expect: The underlying inventory page remains usable.

#### 5.8. TC_SECURITY_004 - Browser back after logout

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Log in, log out, then use browser Back.
    - expect: Protected inventory or cart content is not usable without re-authentication.
    - expect: The session state remains logged out.

#### 5.9. TC_SECURITY_005 - Session isolation

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. In one browser context, log in and add a product.
    - expect: Cart state is visible in that context.
  2. In a separate browser context, open the application.
    - expect: The second context does not inherit the first context's session or cart state.

#### 5.10. TC_UI_001 - Login field attributes

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Inspect Username, Password, and Login controls.
    - expect: The username and password placeholders are visible.
    - expect: The password field masks entered text.
    - expect: The controls are keyboard reachable.

#### 5.11. TC_UI_002 - Keyboard operation

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Use Tab and Shift+Tab to move through login controls.
    - expect: Focus follows a logical order.
    - expect: Enter submits the login form where supported.

#### 5.12. TC_UI_003 - Error accessibility

**File:** `test-plan/saucedemo-security.spec.ts`

**Steps:**
  1. Submit invalid login or incomplete checkout data.
    - expect: Errors are visually distinguishable and readable.
    - expect: The error text is exposed to assistive technology where required.
