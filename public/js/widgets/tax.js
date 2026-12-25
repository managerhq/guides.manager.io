// Tax on one line: the same number typed as tax exclusive and as tax inclusive.
// Manager's formulas: exclusive tax = amount x rate / 100; inclusive tax = amount / (100 + rate) x rate,
// rounded to the currency's decimal places.
Kit.widget("tax", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;
  var frame = Kit.frame(root, Kit.t("Tax inclusive or tax exclusive?"));
  var amount = Kit.numberField(Kit.t("Amount you type on the line"), 110, { min: 0, step: 10 });
  var rate = Kit.numberField(Kit.t("Tax rate, %"), 10, { min: 0, max: 100, step: 0.5 });
  var kind = Kit.select(Kit.t("Document"), [{ value: "sale", label: Kit.t("Sales invoice") }, { value: "purchase", label: Kit.t("Purchase invoice") }], "sale");
  var output = h("div.grid.gap-4.md:grid-cols-2");
  frame.body.appendChild(h("div.grid.gap-3.sm:grid-cols-3", amount.element, rate.element, kind.element));
  frame.body.appendChild(output);
  [amount.input, rate.input].forEach(function (i) { i.addEventListener("input", render); });
  kind.input.addEventListener("change", render);

  function panel(title, note, net, tax) {
    var sale = kind.value() === "sale";
    var total = Kit.round(net + tax);
    var lines = sale
      ? [[Kit.t("Accounts receivable"), total, 0], [Kit.t("Sales"), 0, net], [Kit.t("Tax payable"), 0, tax]]
      : [[Kit.t("Purchases or expense"), net, 0], [Kit.t("Tax payable"), tax, 0], [Kit.t("Accounts payable"), 0, total]];
    return h("div.widget-panel",
      h("div.widget-panel-title", title),
      h("div.grid.grid-cols-3.gap-2.p-3.text-center",
        h("div", h("div.text-xs.text-slate-500", Kit.t("Net")), h("div.text-lg.font-semibold.tabular-nums", money(net))),
        h("div", h("div.text-xs.text-slate-500", Kit.t("Tax")), h("div.text-lg.font-semibold.tabular-nums.text-indigo-700", money(tax))),
        h("div", h("div.text-xs.text-slate-500", sale ? Kit.t("Customer pays") : Kit.t("You pay")), h("div.text-lg.font-semibold.tabular-nums", money(total)))),
      h("table", h("thead", h("tr", h("th", Kit.t("Account")), h("th.num", Kit.t("Debit")), h("th.num", Kit.t("Credit")))),
        h("tbody", lines.map(function (l) { return h("tr", h("td", { class: l[2] ? "ps-8" : "" }, l[0]), h("td.num", l[1] ? money(l[1]) : ""), h("td.num", l[2] ? money(l[2]) : "")); }))),
      h("p.px-3.py-2.text-xs.text-slate-500", note));
  }

  function render() {
    var a = Math.max(0, amount.value()), r = Math.max(0, rate.value());
    var exTax = Kit.round(a * r / 100);
    var incTax = Kit.round(a / (100 + r) * r);
    Kit.clear(output);
    output.appendChild(panel(Kit.t("Amounts are tax exclusive"), Kit.t("Tax = {0} × {1}% = {2}. It is added on top.", money(a), r, money(exTax)), a, exTax));
    output.appendChild(panel(Kit.t("Amounts are tax inclusive"), Kit.t("Tax = {0} ÷ {1} × {2} = {3}. It is taken out of the amount.", money(a), 100 + r, r, money(incTax)), Kit.round(a - incTax), incTax));
  }
  render();
});
