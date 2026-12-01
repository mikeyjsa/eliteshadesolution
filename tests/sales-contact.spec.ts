import { expect, test } from "@playwright/test";
import { migrateSalesContacts, SALES_PHONE, SALES_WHATSAPP } from "../lib/sales-contact";
import { seedDB } from "../lib/seed";

test("retired sales numbers are replaced without changing unrelated contacts", () => {
  const db = seedDB();
  const contact = db.content.find((item) => item.slug === "contact_info")!;
  db.settings.sales_phone = "067 618 2422";
  db.settings.sales_whatsapp = "27820001234";
  db.settings.whatsapp = "27715814268";
  contact.meta.sales_phone = "071-581-4268";
  contact.meta.sales_whatsapp = "+27 71 581 4268";

  expect(migrateSalesContacts(db)).toBe(true);
  expect(db.settings.sales_phone).toBe(SALES_PHONE);
  expect(db.settings.sales_whatsapp).toBe("27820001234");
  expect(db.settings.whatsapp).toBe(SALES_WHATSAPP);
  expect(contact.meta.sales_phone).toBe(SALES_PHONE);
  expect(contact.meta.sales_whatsapp).toBe(SALES_WHATSAPP);
  expect(db.settings.marketing_phone).toBe("060 949 1197");
  expect(migrateSalesContacts(db)).toBe(false);
});
