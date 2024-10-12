import { expect, test } from "@playwright/test";

/**
  The general shapes of tests in Playwright Test are:
    1. Navigate to a URL
    2. Interact with the page
    3. Assert something about the page against your expectations
  Look for this pattern in the tests below!
 */

// If you needed to do something before every test case...
test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:8000/");
});

/**
 * Don't worry about the "async" yet. We'll cover it in more detail
 * for the next sprint. For now, just think about "await" as something
 * you put before parts of your test that might take time to run,
 * like any interaction with the page.
 */
test("on page load, i see a login button", async ({ page }) => {
  // Notice: http, not https! Our front-end is not set up for HTTPs.
  await page.goto("http://localhost:8000/");
  await expect(page.getByLabel("Login")).toBeVisible();
});

test("on page load, i dont see the input box until login", async ({ page }) => {
  // Notice: http, not https! Our front-end is not set up for HTTPs.
  await page.goto("http://localhost:8000/");
  await expect(page.getByLabel("Sign Out")).not.toBeVisible();
  await expect(page.getByLabel("dropdown")).not.toBeVisible();

  // click the login button
  await page.getByLabel("Login").click();
  await expect(page.getByLabel("Sign Out")).toBeVisible();
  await expect(page.getByLabel("dropdown")).toBeVisible();
});

//makes sure everything shows up
test("test everything shows upon creation", async ({ page }) => {
  await expect(page.getByLabel("Mock Header")).toContainText(
    "Real Estate Viewer"
  );
  await expect(page.getByLabel("Login")).toContainText("Login");
  await expect(page.getByText("Real Estate ViewerLogin")).toBeVisible();
  await expect(page.getByLabel("Mock Header")).toBeVisible();
  await expect(page.getByLabel("Login")).toBeVisible();
});

//makes sure everything is there once you log in
test("test things show up upon login", async ({ page }) => {
  await page.getByLabel("Login").click();
  await expect(page.getByLabel("Mock Header")).toBeVisible();
  await expect(page.getByLabel("Mock Header")).toContainText(
    "Real Estate Viewer"
  );
  await expect(page.getByLabel("Sign Out")).toBeVisible();
  await expect(page.getByLabel("Sign Out")).toContainText("Sign out");
  await expect(page.getByText("Select Data Below.")).toBeVisible();
  await expect(
    page.getByLabel("Select container").locator("div")
  ).toContainText("Select Data Below.");
  await expect(page.getByLabel("dropdown")).toBeVisible();
  await expect(page.getByLabel("dropdown")).toContainText(
    "Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5"
  );
  await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();
  await expect(page.locator("#root")).toContainText("Submit");
});

//makes sure one works
test("test dataset one", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByLabel("load data")).toBeVisible();
  await expect(page.locator("thead")).toContainText("Property ID");
  await page.getByRole("cell", { name: "Address" }).click();
  await expect(page.locator("tbody")).toContainText("1");
  await expect(page.locator("tbody")).toContainText("2");
});

//makes sure everything in 2 works
test("test datset two", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByLabel("dropdown").selectOption("Dataset 2");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByLabel("load data")).toBeVisible();
  await expect(page.locator("thead")).toContainText("Property ID");
  await expect(page.locator("tbody")).toContainText("3");
  await expect(page.locator("tbody")).toContainText("4");
  await expect(page.locator("tbody")).toContainText("5");
  await expect(page.locator("tbody")).toContainText("6");
});

//makes sure everything in 3 works
test("test dataset 3", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByLabel("dropdown").selectOption("Dataset 3");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByLabel("load data")).toBeVisible();
  await expect(page.getByRole("cell", { name: "Property ID" })).toBeVisible();
  await expect(page.locator("tbody")).toContainText("7");
  await expect(page.locator("tbody")).toContainText("8");
  await expect(page.getByRole("cell", { name: "9" })).toBeVisible();
  await expect(page.locator("tbody")).toContainText("9");
  await expect(
    page.getByText(
      "Property IDAddressPriceBedroomsBathroomsStatusAgent7404 Cedar St$150,"
    )
  ).toBeVisible();
});

//makes sure everything in 4 works
test("test dataset 4", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByLabel("dropdown").selectOption("Dataset 4");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("#root")).toContainText("Submit");
  await expect(page.getByLabel("load data")).toBeVisible();
  await expect(page.locator("thead")).toContainText("Property ID");
  await expect(page.locator("tbody")).toContainText("10");
  await expect(page.locator("tbody")).toContainText("11");
  await expect(page.locator("tbody")).toContainText("12");
  await expect(page.locator("thead")).toContainText("School District");
});

//makes sure everything in 5 works
test("test data 5", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByLabel("dropdown").selectOption("Dataset 5");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByLabel("load data")).toBeVisible();
  await expect(page.locator("thead")).toContainText("Property ID");
  await expect(page.locator("tbody")).toContainText("13");
  await expect(page.locator("tbody")).toContainText("14");
  await expect(page.locator("tbody")).toContainText("15");
  await expect(page.getByLabel("dropdown")).toContainText(
    "Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5"
  );
  await expect(page.locator("#root")).toContainText("Submit");
  await expect(page.getByLabel("Mock Header")).toContainText(
    "Real Estate Viewer"
  );
  await expect(page.getByLabel("Sign Out")).toContainText("Sign out");
});

//makes sure everything works if you load many times
test("load consecutive and exit", async ({ page }) => {
  await page.goto("http://localhost:8000/");
  await expect(page.getByLabel("Mock Header")).toContainText(
    "Real Estate Viewer"
  );
  await expect(page.getByLabel("Login")).toContainText("Login");
  await page.getByLabel("Login").click();
  await expect(page.getByLabel("Mock Header")).toBeVisible();
  await expect(page.getByLabel("Sign Out")).toBeVisible();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByRole("cell", { name: "$250,000" }).click();
  await page.getByRole("cell", { name: "$300,000" }).click();
  await page.getByRole("cell", { name: "Elm St" }).click();
  await page.getByRole("cell", { name: "Main St" }).click();
  await page.getByLabel("Mock Header").click();
  await page.getByRole("cell", { name: "2" }).nth(3).click();
  await page.getByRole("cell", { name: "Property ID" }).click();
  await page.getByRole("cell", { name: "Address" }).click();
  await page.getByRole("cell", { name: "3" }).nth(1).click();
  await page.getByRole("cell", { name: "2" }).nth(2).click();
  await page.getByLabel("load data").click();
  await page.getByLabel("load data").click();
  await page.getByLabel("load data").click();
  await page.getByLabel("load data").click();
  await page.getByLabel("dropdown").selectOption("Dataset 4");
  await expect(page.locator("thead")).toContainText("Property ID");
  await expect(page.locator("tbody")).toContainText("1");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(
    page.getByRole("cell", { name: "10", exact: true })
  ).toBeVisible();
  await expect(page.locator("tbody")).toContainText("808 Chestnut St");
  await expect(page.locator("thead")).toContainText("Neighborhood");
  await expect(page.locator("tbody")).toContainText("Riverside");
  await expect(page.locator("tbody")).toContainText("12");
  await page.getByLabel("dropdown").selectOption("Dataset 2");
  await page.getByLabel("load data").click();
  //below tests to make sure NDI... is not there before pressing load.
  await expect(
    page.getByRole("cell", { name: "NDI Ogemawahj Rd" })
  ).not.toBeVisible();
  await page.getByRole("button", { name: "Submit" }).click();
  //now is there
  await expect(page.locator("tbody")).toContainText("NDI Ogemawahj Rd");
  await expect(page.locator("tbody")).toContainText("6");
  await expect(page.getByLabel("Sign Out")).toBeVisible();
  await page.getByLabel("Sign Out").click();
  await expect(page.getByLabel("Mock Header")).toContainText(
    "Real Estate Viewer"
  );
  await expect(page.getByLabel("Login")).toContainText("Login");
});

//makes sure everything is gone when signing out
test("test things disappear after log out", async ({ page }) => {
  await page.getByLabel("Login").click();
  await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();
  await expect(page.getByLabel("dropdown")).toBeVisible();
  await expect(page.getByText("Select Data Below.")).toBeVisible();
  await page.getByLabel("Sign Out").click();
  await expect(page.getByRole("button", { name: "Submit" })).not.toBeVisible();
  await expect(page.getByLabel("dropdown")).not.toBeVisible();
  await expect(page.getByText("Select Data Below.")).not.toBeVisible();
});

//makes sure everything works from multiple combos
test("test login, load multiple datasets, log out", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(
    page.getByRole("cell", { name: "1", exact: true })
  ).toBeVisible();
  await page.getByLabel("Sign Out").click();
  await expect(
    page.getByRole("cell", { name: "1", exact: true })
  ).not.toBeVisible();
  await page.getByLabel("Login").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByLabel("load data")).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "1", exact: true })
  ).toBeVisible();
  await page.getByLabel("dropdown").selectOption("Dataset 4");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByRole("cell", { name: "Chestnut St" })).toBeVisible();
  await page.getByLabel("Sign Out").click();
  await expect(page.getByLabel("Mock Header")).toContainText(
    "Real Estate Viewer"
  );
});
