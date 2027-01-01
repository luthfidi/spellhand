import assert from "node:assert/strict";
import { test } from "node:test";
import { certificateQuery, cleanName, parseCertificate } from "./certificate.ts";

const TODAY = new Date("2027-01-02T10:00:00Z");

test("a certificate survives the round trip through its own link", () => {
  const cert = { name: "Siti Nurhaliza & Co. 🤟", date: "2027-01-02" };
  const params = Object.fromEntries(new URLSearchParams(certificateQuery(cert)));
  assert.deepEqual(parseCertificate(params, TODAY), cert);
});

test("names lose control, bidi and zero-width characters, and extra spaces", () => {
  assert.equal(cleanName("  A\u202Eda\u0000  \u200BLovelace\n"), "Ada Lovelace");
  assert.equal(cleanName("\u200B\u202E "), "");
});

test("long names are cut without splitting an emoji in half", () => {
  const cut = cleanName("a".repeat(39) + "🤟🤟");
  assert.equal(cut, "a".repeat(39) + "🤟");
});

test("links with a missing, repeated or impossible value are rejected", () => {
  const bad = [
    {},
    { name: "Ada" },
    { date: "2027-01-02" },
    { name: " ", date: "2027-01-02" },
    { name: ["Ada", "Bob"], date: "2027-01-02" },
    { name: "Ada", date: "2027-02-30" },
    { name: "Ada", date: "02/01/2027" },
    { name: "Ada", date: "2027-01-02T00:00" },
  ];
  for (const params of bad) assert.equal(parseCertificate(params, TODAY), null);
});

test("dates must fall between the launch and now, with a day of slack for time zones", () => {
  assert.equal(parseCertificate({ name: "Ada", date: "2026-04-30" }, TODAY), null);
  assert.ok(parseCertificate({ name: "Ada", date: "2027-01-03" }, TODAY));
  assert.equal(parseCertificate({ name: "Ada", date: "2027-01-04" }, TODAY), null);
});
