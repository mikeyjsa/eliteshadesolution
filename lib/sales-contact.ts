import type { DB } from "./types";

export const SALES_PHONE = "076 865 1207";
export const SALES_WHATSAPP = "27768651207";

function isRetiredSalesNumber(value?: string) {
  const digits = value?.replace(/\D/g, "").replace(/^(?:0027|27|0)/, "");
  return digits === "715814268" || digits === "676182422";
}

export function migrateSalesContacts(db: Pick<DB, "settings" | "content">): boolean {
  let changed = false;
  const replace = <K extends string>(fields: Partial<Record<K, unknown>>, key: K, value: string) => {
    const existing = fields[key];
    if (typeof existing === "string" && isRetiredSalesNumber(existing)) {
      fields[key] = value;
      changed = true;
    }
  };

  replace(db.settings, "sales_phone", SALES_PHONE);
  replace(db.settings, "sales_whatsapp", SALES_WHATSAPP);
  replace(db.settings, "whatsapp", SALES_WHATSAPP);
  for (const item of db.content) {
    if (item.type !== "block" || item.slug !== "contact_info") continue;
    replace(item.meta, "sales_phone", SALES_PHONE);
    replace(item.meta, "sales_whatsapp", SALES_WHATSAPP);
  }
  return changed;
}
