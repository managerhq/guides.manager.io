// Straight-line versus declining-balance depreciation, year by year.
// Manager's Depreciation Calculation Worksheet uses declining balance: book value x rate x days / 365.
Kit.widget("depreciation", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;
  var frame = Kit.frame(root, Kit.t("Two ways to spread a cost"));
  var cost = Kit.numberField(Kit.t("Cost of the asset"), 20000, { min: 0, step: 1000 });
  var rate = Kit.numberField(Kit.t("Depreciation rate, % per year"), 20, { min: 1, max: 100, step: 1 });
  var years = Kit.numberField(Kit.t("Years to show"), 8, { min: 1, max: 20, step: 1 });
  var output = h("div");
  frame.body.appendChild(h("div.grid.gap-3.sm:grid-cols-3", cost.element, rate.element, years.element));
  frame.body.appendChild(output);
  [cost, rate, years].forEach(function (f) { f.input.addEventListener("input", render); });

  function render() {
    var c = Math.max(0, cost.value()), r = Math.min(100, Math.max(0, rate.value())) / 100, n = Math.min(20, Math.max(1, Math.round(years.value())));
    var straight = c, declining = c, rows = [], max = c || 1;
    for (var year = 1; year <= n; year++) {
      var s = Math.min(straight, Kit.round(c * r));
      var d = Kit.round(declining * r);
      straight = Kit.round(straight - s); declining = Kit.round(declining - d);
      rows.push({ year: year, s: s, sBook: straight, d: d, dBook: declining });
    }
    function bar(value, colour) {
      return h("div.h-2.rounded-sm", { class: colour, style: "width:" + Math.max(0, value / max * 100) + "%" });
    }
    Kit.clear(output);
    output.appendChild(h("div.widget-panel", h("div.overflow-x-auto", h("table",
      h("thead",
        h("tr", h("th", ""), h("th.num", { colSpan: 2 }, Kit.t("Straight line")), h("th.num", { colSpan: 2 }, Kit.t("Declining balance (the worksheet)")), h("th", Kit.t("Book value"))),
        h("tr", h("th", Kit.t("Year")), h("th.num", Kit.t("Charge")), h("th.num", Kit.t("Book value")), h("th.num", Kit.t("Charge")), h("th.num", Kit.t("Book value")), h("th.w-40", ""))),
      h("tbody", rows.map(function (row) {
        return h("tr", h("td", row.year), h("td.num", money(row.s, true)), h("td.num", money(row.sBook, true)), h("td.num", money(row.d)), h("td.num", money(row.dBook)),
          h("td", h("div.space-y-0.5", bar(row.sBook, "bg-sky-500"), bar(row.dBook, "bg-violet-500"))));
      }))))));
    output.appendChild(h("p.mt-2.text-xs.text-slate-500", h("span.me-3.inline-flex.items-center.gap-1", h("span.inline-block.h-2.w-3.rounded-sm.bg-sky-500"), Kit.t("straight line")),
      h("span.inline-flex.items-center.gap-1", h("span.inline-block.h-2.w-3.rounded-sm.bg-violet-500"), Kit.t("declining balance")),
      " · " + Kit.t("Straight line reaches zero after {0} years.", r > 0 ? Math.ceil(1 / r) : "∞") + " " + Kit.t("Declining balance charges more early on and never quite reaches zero.")));
  }
  render();
});
