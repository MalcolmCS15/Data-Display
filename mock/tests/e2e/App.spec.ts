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

test("test proper load upoon opening", async ({ page }) => {
  await expect(page.getByText("Real Estate ViewerLogin")).toBeVisible();
  await expect(page.getByLabel("Mock Header")).toBeVisible();
  await expect(page.getByLabel("Login")).toBeVisible();
  await expect(page.getByLabel("Login")).toContainText("Login");
});

test("test after login", async ({ page }) => {
  await page.getByLabel("Login").click();
  await expect(page.getByLabel("dropdown")).toBeVisible();
  await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();
  await expect(page.getByLabel("Sign Out")).toBeVisible();
  await expect(page.getByLabel("Sign Out")).toContainText("Sign out");
});

test("test load one dataset as table", async ({ page }) => {
  await page.getByLabel("Login").click();
  await expect(page.getByLabel("dropdown")).toContainText(
    "Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5"
  );
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByText("See as Bar ChartProperty")).toBeVisible();
  await expect(
    page.locator("div").filter({ hasText: /^See as Bar Chart$/ })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "See as Bar Chart" })
  ).toBeVisible();
  await expect(page.locator("#root")).toContainText("See as Bar Chart");
  await expect(page.locator("tbody")).toContainText("1");
});

test("test switching dataset", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByLabel("dropdown").selectOption("Dataset 4");
  await expect(
    page.getByRole("button", { name: "See as Bar Chart" })
  ).toBeVisible();
  await expect(page.locator("#root")).toContainText("See as Bar Chart");
  await expect(page.locator("#root")).toContainText("Submit");
  await expect(page.locator("tbody")).toContainText("123 Main St"); //make sure data hasnt changed until submit
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("tbody")).toContainText("707 Cherry St");
  await expect(page.locator("tbody")).toContainText("808 Chestnut St");
});

test("test log out works", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByLabel("Sign Out").click();
  await expect(page.locator("html")).toBeVisible();
  await expect(
    page.getByText("Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5Submit")
  ).not.toBeVisible();
  await expect(
    page.getByText(
      "Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5SubmitSee as Bar ChartProperty"
    )
  ).not.toBeVisible();
  await page.getByLabel("Login").click();
  await expect(
    page.getByText("Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5Submit")
  ).toBeVisible();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(
    page.getByText(
      "Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5SubmitSee as Bar ChartProperty"
    )
  ).toBeVisible();
});

test("test", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page
    .getByText(
      "Real Estate ViewerSign outDataset 1Dataset 2Dataset 3Dataset 4Dataset 5Submit"
    )
    .click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByRole("button", { name: "See as Bar Chart" }).click();
  await page.getByLabel("Y Axis:").selectOption("Bedrooms");
  await expect(page.getByRole("img")).toBeVisible();
  await expect(page.getByLabel("X Axis:")).toContainText(
    "Property IDAddressPriceBedroomsBathrooms"
  );
  await expect(page.getByLabel("Y Axis:")).toContainText(
    "Property IDAddressPriceBedroomsBathrooms"
  );
});

test("test switch bar charts", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByRole("button", { name: "See as Bar Chart" }).click();
  await page
    .getByText(
      "Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5SubmitSee as TableX Axis:Property"
    )
    .click();
  await page.getByLabel("dropdown").selectOption("Dataset 2");
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByLabel("Y Axis:").selectOption("Bedrooms");
  await expect(page.getByRole("img")).toBeVisible();
  await expect(page.getByLabel("dropdown")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "See as Table" })
  ).toBeVisible();
});

test("test bar chart to table to switch to bar chart", async ({ page }) => {
  await page.getByLabel("Login").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByRole("button", { name: "See as Bar Chart" }).click();
  await page.getByLabel("Y Axis:").selectOption("Bathrooms");
  await page.getByRole("button", { name: "See as Table" }).click();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("#root")).toContainText("See as Bar Chart");
  await expect(page.locator("tbody")).toContainText("7");
  await page.getByRole("button", { name: "See as Bar Chart" }).click();
  await expect(page.getByRole("img")).toBeVisible();
  await expect(page.locator("#root")).toContainText("See as Table");
});

test("test price accepted on the y axis", async ({ page }) => {
  await page
    .getByText("Dataset 1Dataset 2Dataset 3Dataset 4Dataset 5Submit")
    .click();
  await page.getByLabel("Login").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByRole("button", { name: "See as Bar Chart" }).click();
  await page.getByLabel("Y Axis:").selectOption("Price");
  await expect(page.getByRole("img")).toBeVisible();
});
