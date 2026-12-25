// How a customer's payment is matched to invoices. Manager's rule for money credited to a customer
// with no invoice named: pay invoices in order of due date (then reference), carry the remainder
// forward, and leave anything left over as a credit on the customer's account.
Kit.widget("allocation", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;
  var frame = Kit.frame(root, "Where does the payment go?");

  var INVOICES = [
    { ref: "INV-101", issued: "3 Feb", due: "5 Mar", order: 1, total: 400 },
    { ref: "INV-102", issued: "18 Feb", due: "20 Mar", order: 3, total: 650 },
    { ref: "INV-103", issued: "25 Feb", due: "12 Mar", order: 2, total: 300 },
  ];
  var amount = 500, target = "";

  var amountInput = h("input.widget-input.!w-28", { type: "number", min: 0, step: 50, value: amount, oninput: function () { amount = Math.max(0, parseFloat(amountInput.value) || 0); render(); } });
  var targetSelect = h("select.widget-input.!w-44", { onchange: function () { target = targetSelect.value; render(); } },
    h("option", { value: "" }, "Automatic"), INVOICES.map(function (i) { return h("option", { value: i.ref }, i.ref); }));
  var output = h("div.space-y-4");
  var targetLabel = h("label", { style: "display:none" }, h("span.widget-label", "Invoice on the receipt line"), targetSelect);
  // Starts with automatic matching only. The reader can add naming an invoice on the receipt line.
  var levels = Kit.levels(["the basics", "naming an invoice"], function (level) {
    targetLabel.style.display = level >= 1 ? "" : "none";
    if (level < 1) { target = ""; targetSelect.value = ""; }
    render();
  });
  frame.body.appendChild(levels.element);
  frame.body.appendChild(h("div.flex.flex-wrap.items-end.gap-4",
    h("label", h("span.widget-label", "Amount received"), amountInput),
    targetLabel,
    h("div.flex.gap-2", [300, 700, 1350, 1500].map(function (v) {
      return h("button.widget-btn", { type: "button", onclick: function () { amount = v; amountInput.value = v; render(); } }, money(v, false, 0));
    }))));
  frame.body.appendChild(output);

  function render() {
    var applied = {}, left = amount, steps = [];
    INVOICES.forEach(function (i) { applied[i.ref] = 0; });

    if (target) {
      // A named invoice takes the whole amount, even beyond its balance.
      applied[target] = amount; left = 0;
      var inv = INVOICES.filter(function (i) { return i.ref === target; })[0];
      steps.push("You named " + target + ", so all " + money(amount) + " goes to it." + (amount > inv.total ? " That is " + money(amount - inv.total) + " more than the invoice, so the invoice shows as overpaid." : ""));
    } else {
      INVOICES.slice().sort(function (a, b) { return a.order - b.order; }).forEach(function (i) {
        if (left <= 0) return;
        var take = Math.min(left, i.total);
        applied[i.ref] = take; left -= take;
        steps.push(i.ref + " (due " + i.due + ") takes " + money(take) + (take < i.total ? " and still has " + money(i.total - take) + " to pay." : " and is paid in full."));
      });
      if (left > 0) steps.push(money(left) + " is left over. It stays on the customer's account as a credit and will be used by their next invoice.");
      if (!amount) steps.push("Enter an amount.");
    }

    var totalDue = 0;
    Kit.clear(output);
    output.appendChild(h("div.widget-panel", h("div.overflow-x-auto", h("table",
      h("thead", h("tr", h("th", "Invoice"), h("th", "Issued"), h("th", "Due"), h("th.num", "Invoice amount"), h("th.num", "This payment"), h("th.num", "Balance due"), h("th", "Status"))),
      h("tbody", INVOICES.map(function (i) {
        var balance = i.total - applied[i.ref];
        totalDue += balance;
        var status = balance === 0 ? "Paid in full" : balance < 0 ? "Overpaid" : "Overdue";
        var colour = balance === 0 ? "bg-emerald-100 text-emerald-800" : balance < 0 ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-700";
        var row = h("tr", h("td.font-semibold", i.ref), h("td", i.issued), h("td", i.due), h("td.num", money(i.total)),
          h("td.num", { class: applied[i.ref] ? "font-semibold text-emerald-700" : "text-slate-300" }, applied[i.ref] ? "−" + money(applied[i.ref]) : "·"),
          h("td.num", money(balance)), h("td", h("span.rounded.px-1.5.py-0.5.text-xs.font-semibold", { class: colour }, status)));
        if (applied[i.ref]) Kit.flash(row);
        return row;
      })),
      h("tfoot",
        left > 0 ? h("tr", h("td", { colSpan: 4 }, "Unallocated credit"), h("td.num.font-semibold.text-emerald-700", "−" + money(left)), h("td.num", "(" + money(left) + ")"), h("td")) : null,
        h("tr.font-bold", h("td", { colSpan: 5 }, "Accounts receivable for this customer"), h("td.num", money(totalDue - left)), h("td", totalDue - left < 0 ? "Overpaid" : totalDue - left === 0 ? "Paid" : "Unpaid")))))));
    output.appendChild(h("div.widget-say", h("ol.list-decimal.space-y-0.5.pl-5", steps.map(function (s) { return h("li", s); }))));
  }
  render();
});
