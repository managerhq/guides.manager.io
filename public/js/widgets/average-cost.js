// Moving weighted-average cost: buy at different prices, sell, and see what each sale costs.
// This is the calculation Manager's Inventory Cost Correction performs: on each day with a sale,
// unit cost = value of stock held / quantity held, and the sale leaves at that cost.
Kit.widget("average-cost", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money, qty = Kit.qty;
  var frame = Kit.frame(root, Kit.t("What did the goods you sold cost?"));

  var START = [
    { type: "buy", qty: 10, price: 5 },
    { type: "buy", qty: 10, price: 7 },
    { type: "sell", qty: 8, price: 12 },
  ];
  var rows = START.map(function (r) { return Object.assign({}, r); });
  var buyQty = 10, buyPrice = 9, sellQty = 5, sellPrice = 12;

  function calculate() {
    var onHand = 0, value = 0, sales = 0, cogs = 0;
    var out = rows.map(function (row) {
      var line = { row: row };
      if (row.type === "buy") {
        onHand += row.qty; value += row.qty * row.price;
        line.amount = row.qty * row.price;
      } else {
        var unit = onHand > 0 ? value / onHand : 0;
        line.unit = unit;
        line.cost = Kit.round(row.qty * unit);
        line.revenue = row.qty * row.price;
        onHand -= row.qty; value -= line.cost;
        if (onHand === 0) value = 0;
        sales += line.revenue; cogs += line.cost;
      }
      line.onHand = onHand; line.value = value; line.average = onHand > 0 ? value / onHand : 0;
      return line;
    });
    return { lines: out, onHand: onHand, value: value, sales: sales, cogs: cogs };
  }

  function render() {
    var result = calculate();
    Kit.clear(frame.body);
    Kit.clear(frame.actions);
    frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", disabled: !rows.length, onclick: function () { rows.pop(); render(); } }, Kit.t("Undo")));
    frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", onclick: function () { rows = START.map(function (r) { return Object.assign({}, r); }); render(); } }, Kit.t("Start again")));

    function field(label, value, set, step) {
      var input = h("input.widget-input.!w-20", { type: "number", min: 0, step: step || 1, value: value, oninput: function () { set(Math.max(0, parseFloat(input.value) || 0)); } });
      return h("label", h("span.widget-label", label), input);
    }
    frame.body.appendChild(h("div.grid.gap-3.sm:grid-cols-2",
      h("div.flex.flex-wrap.items-end.gap-2.rounded-lg.border.border-slate-200.p-3",
        field(Kit.t("Buy qty"), buyQty, function (v) { buyQty = v; }), field(Kit.t("at unit price"), buyPrice, function (v) { buyPrice = v; }, "any"),
        h("button.widget-btn.widget-btn-primary", { type: "button", onclick: function () { if (buyQty > 0) { rows.push({ type: "buy", qty: buyQty, price: buyPrice }); render(); } } }, Kit.t("Purchase"))),
      h("div.flex.flex-wrap.items-end.gap-2.rounded-lg.border.border-slate-200.p-3",
        field(Kit.t("Sell qty"), sellQty, function (v) { sellQty = v; }), field(Kit.t("at unit price"), sellPrice, function (v) { sellPrice = v; }, "any"),
        h("button.widget-btn.widget-btn-primary", { type: "button", disabled: result.onHand <= 0, onclick: function () { if (sellQty > 0 && sellQty <= result.onHand) { rows.push({ type: "sell", qty: sellQty, price: sellPrice }); render(); } } }, Kit.t("Sale")),
        h("span.text-xs.text-slate-500", Kit.t("In stock: {0}", qty(result.onHand))))));

    frame.body.appendChild(h("div.widget-panel", h("div.overflow-x-auto", h("table",
      h("thead", h("tr", h("th", "#"), h("th", Kit.t("What happened")), h("th.num", Kit.t("Cost of this line")), h("th.num", Kit.t("Qty owned")), h("th.num", Kit.t("Total cost")), h("th.num", Kit.t("Average cost")))),
      h("tbody", result.lines.length ? result.lines.map(function (line, i) {
        var buy = line.row.type === "buy";
        var tr = h("tr",
          h("td.text-slate-400", i + 1),
          h("td", h("span.font-semibold", { class: buy ? "text-sky-700" : "text-rose-600" }, (buy ? Kit.t("Purchase") : Kit.t("Sale")) + " "),
            qty(line.row.qty) + " × " + money(line.row.price),
            buy ? null : h("span.block.text-xs.text-slate-500", Kit.t("leaves stock at the average of {0} each", money(line.unit, false, 4).replace(/0{1,2}$/, "")))),
          h("td.num", { class: buy ? "" : "text-rose-600" }, buy ? "+" + money(line.amount) : "−" + money(line.cost)),
          h("td.num", qty(line.onHand)), h("td.num", money(line.value)), h("td.num.font-semibold", line.onHand > 0 ? money(line.average, false, 4).replace(/0{1,2}$/, "") : "–"));
        if (i === result.lines.length - 1) Kit.flash(tr);
        return tr;
      }) : h("tr", h("td.text-slate-500", { colSpan: 6 }, Kit.t("Nothing recorded yet. Make a purchase."))))))));

    var profit = result.sales - result.cogs;
    frame.body.appendChild(h("div.grid.gap-2.sm:grid-cols-4", [
      [Kit.t("Sales (Inventory - sales)"), money(result.sales)],
      [Kit.t("Cost of sales (Inventory - cost)"), money(result.cogs)],
      [Kit.t("Gross profit"), money(profit)],
      [Kit.t("Left in Inventory on hand"), money(result.value)],
    ].map(function (pair) {
      return h("div.rounded-lg.border.border-slate-200.p-2.5", h("div.text-xs.font-semibold.text-slate-600", pair[0]), h("div.text-xl.font-semibold.tabular-nums.text-slate-900", pair[1]));
    })));
    frame.body.appendChild(h("p.text-xs.text-slate-500", Kit.t("A purchase at a new price changes the average for everything still in stock. A sale does not change the average: it only takes units out at the current one.")));
  }
  render();
});
