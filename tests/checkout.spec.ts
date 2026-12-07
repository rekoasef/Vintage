import { test, expect, type Page } from "@playwright/test";

/** Captures window.open calls so we can inspect the generated WhatsApp URL. */
async function captureWindowOpen(page: Page) {
  await page.addInitScript(() => {
    (window as unknown as { __opened: string[] }).__opened = [];
    window.open = ((url?: string | URL) => {
      (window as unknown as { __opened: string[] }).__opened.push(String(url));
      return { opener: null } as unknown as Window;
    }) as typeof window.open;
  });
}

async function addFromPDP(page: Page, slug: string, opts: { size?: string; color?: string; qty?: number }) {
  await page.goto(`/product/${slug}`);
  if (opts.color) await page.getByRole("button", { name: opts.color, exact: true }).click();
  if (opts.size) await page.getByRole("button", { name: opts.size, exact: true }).click();
  for (let i = 1; i < (opts.qty ?? 1); i++) await page.getByRole("group", { name: "Cantidad" }).getByRole("button", { name: "Sumar uno" }).click();
  await page.getByRole("button", { name: /Agregar a la bolsa/ }).click();
  await expect(page.getByRole("status").filter({ hasText: "Agregado a tu bolsa" })).toBeVisible();
}

const bagButton = (page: Page) => page.getByRole("button", { name: /^Bolsa de compras/ });

test("requires size and color before adding", async ({ page }) => {
  await page.goto("/product/top-bordado-festivo");
  await page.getByRole("button", { name: /Agregar a la bolsa/ }).click();
  await expect(page.getByText("Elegí un talle.")).toBeVisible();
  await expect(page.getByText("Elegí un color.")).toBeVisible();
  await expect(bagButton(page)).toHaveAccessibleName("Bolsa de compras, 0 productos");
});

test("cart: variants, quantities, totals, removal and persistence", async ({ page }) => {
  await addFromPDP(page, "blazer-falak", { size: "M" });
  await addFromPDP(page, "conjunto-sastrero-blanco", { size: "S", qty: 2 });
  await addFromPDP(page, "conjunto-sastrero-blanco", { size: "M" });
  await expect(bagButton(page)).toHaveAccessibleName("Bolsa de compras, 4 productos");

  await bagButton(page).click();
  const drawer = page.getByRole("dialog", { name: /Tu bolsa/ });
  await expect(drawer.getByRole("listitem")).toHaveCount(3); // S and M sets stay separate lines
  // 89.000 + 2×129.000 + 129.000 = 476.000
  await expect(drawer.getByText("$476.000")).toBeVisible();

  await drawer.getByRole("group", { name: "Cantidad de Blazer Falak" }).getByRole("button", { name: "Sumar uno" }).click();
  await expect(drawer.getByText("$565.000")).toBeVisible();
  await drawer.getByRole("group", { name: "Cantidad de Blazer Falak" }).getByRole("button", { name: "Restar uno" }).click();
  await expect(drawer.getByText("$476.000")).toBeVisible();

  // second set line = size M
  await drawer.getByRole("listitem").filter({ hasText: "Conjunto de Lino Blanco" }).nth(1).getByRole("button", { name: "Quitar" }).click();
  await expect(drawer.getByRole("listitem")).toHaveCount(2);
  await expect(drawer.getByText("$347.000")).toBeVisible();

  await page.reload();
  await expect(bagButton(page)).toHaveAccessibleName("Bolsa de compras, 3 productos");
});

test("checkout validates and builds the WhatsApp message", async ({ page }) => {
  await captureWindowOpen(page);
  await addFromPDP(page, "blazer-falak", { size: "M" });
  await addFromPDP(page, "conjunto-sastrero-blanco", { size: "S", qty: 2 });

  await bagButton(page).click();
  await page.getByRole("button", { name: /Finalizar pedido por WhatsApp/i }).click();
  await expect(page).toHaveURL(/\/checkout$/);

  await expect(page.getByRole("dialog", { name: /Tu bolsa/ })).toHaveCount(0);
  const submit = page.locator("main").getByRole("button", { name: /Finalizar pedido por WhatsApp/i });
  await submit.click();
  await expect(page.getByText("Ingresá tu nombre")).toBeVisible();
  await expect(page.getByText("Indicá tu localidad")).toBeVisible();

  await page.getByLabel(/Nombre y apellido/).fill("María González");
  await page.getByLabel(/Localidad/).fill("Las Rosas");
  await page.getByLabel(/Dirección de entrega/).fill("San Martín 123 & 1°B");
  await page.getByLabel(/Comentarios/).fill("¿Tienen envío el sábado? #regalo");
  await submit.click();

  await expect(page.getByRole("heading", { name: /Tu pedido está listo en WhatsApp/ })).toBeVisible();
  const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
  expect(opened).toHaveLength(1);
  const url = new URL(opened[0]);
  expect(url.origin + url.pathname).toBe("https://wa.me/5493471343991");
  expect(opened[0]).toContain("%0A"); // line breaks encoded
  expect(opened[0].split("?text=")[1]).not.toMatch(/[\s#&?]/); // spaces, newlines and reserved chars are percent-encoded

  const text = url.searchParams.get("text")!;
  expect(text).toContain("¡Hola! Quiero realizar un pedido en Vintage Love 🛍️");
  expect(text).toContain("1. Blazer Falak\nTalle: M\nColor: Gris carbón\nCantidad: 1\nPrecio unitario: $89.000\nSubtotal: $89.000");
  expect(text).toContain("2. Conjunto de Lino Blanco\nTalle: S\nColor: Blanco\nCantidad: 2\nPrecio unitario: $129.000\nSubtotal: $258.000");
  expect(text).toContain("TOTAL DEL PEDIDO: $347.000");
  expect(text).toContain("Nombre: María González\nEntrega: Envío a domicilio\nLocalidad: Las Rosas\nDirección: San Martín 123 & 1°B");
  expect(text).toContain("Comentarios: ¿Tienen envío el sábado? #regalo");

  // Cart is NOT cleared after opening WhatsApp.
  await expect(bagButton(page)).toHaveAccessibleName("Bolsa de compras, 3 productos");
});

test("checkout with store pickup does not require city", async ({ page }) => {
  await captureWindowOpen(page);
  await addFromPDP(page, "aros-gota", {});
  await page.goto("/checkout");
  await page.getByLabel(/Nombre y apellido/).fill("Ana");
  await page.getByText("Retiro en tienda").click();
  await page.getByRole("button", { name: /Finalizar pedido por WhatsApp/i }).click();
  const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
  const text = new URL(opened[0]).searchParams.get("text")!;
  expect(text).toContain("Talle: Único\nColor: Negro y dorado");
  expect(text).toContain("Entrega: Retiro en tienda");
  expect(text).not.toContain("Localidad:");
});

test("popup blocked shows a direct WhatsApp link", async ({ page }) => {
  await page.addInitScript(() => {
    window.open = (() => null) as typeof window.open;
  });
  await addFromPDP(page, "aros-gota", {});
  await page.goto("/checkout");
  await page.getByLabel(/Nombre y apellido/).fill("Ana");
  await page.getByText("Retiro en tienda").click();
  await page.getByRole("button", { name: /Finalizar pedido por WhatsApp/i }).click();
  const link = page.getByRole("link", { name: "Abrir WhatsApp" });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", /^https:\/\/wa\.me\/5493471343991\?text=/);
});

test("compra rápida, favoritos y búsqueda", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("article").filter({ hasText: "Conjunto de Lino Blanco" }).first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200); // let the scroll reveal settle
  await card.getByRole("button", { name: /^Compra rápida/ }).filter({ visible: true }).first().click();
  await card.getByRole("button", { name: "Agregar Conjunto de Lino Blanco, talle L, a la bolsa" }).click();
  await expect(bagButton(page)).toHaveAccessibleName("Bolsa de compras, 1 producto");

  await card.getByRole("button", { name: "Guardar Conjunto de Lino Blanco en favoritos" }).click();
  await page.goto("/wishlist");
  await expect(page.getByRole("article").filter({ hasText: "Conjunto de Lino Blanco" })).toBeVisible();

  await page.getByRole("button", { name: "Buscar" }).click();
  await page.getByRole("searchbox").fill("lino");
  await expect(page.getByRole("dialog", { name: "Buscar productos" }).getByText("Conjunto de Lino Blanco")).toBeVisible();
  await page.getByRole("searchbox").fill("zzzz");
  await expect(page.getByText(/No encontramos nada/)).toBeVisible();
});

test("shop filters and sorting", async ({ page }) => {
  await page.goto("/shop?category=accessories&sort=price-asc");
  const names = page.getByRole("article").getByRole("heading");
  await expect(names).toHaveCount(4);
  await expect(names.first()).toHaveText("Aros Gota");
  await expect(names.last()).toHaveText("Cartera Corazón");
});
