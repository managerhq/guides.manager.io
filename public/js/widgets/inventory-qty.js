// Inventory quantity simulator: record orders, invoices, delivery notes and goods receipts for one item
// and watch every quantity column Manager keeps. The formulas are the ones Manager uses:
//   Qty owned            = Qty on hand + Qty to receive - Qty awaiting invoice - Qty to deliver + Qty to invoice
//   Qty to deliver / Qty to invoice: one balance per customer, sales invoices less delivery notes.
//     Positive is Qty to deliver, negative is Qty to invoice. The example has one customer and one supplier.
//   Qty to receive / Qty awaiting invoice: the same for a supplier, purchase invoices less goods receipts.
//   Qty reserved         = sales orders: ordered - max(invoiced, delivered), never below zero
//   Qty on order         = purchase orders: ordered - max(invoiced, received), never below zero
//   Qty available        = Qty on hand - Qty to deliver - Qty reserved
//   Qty to be available  = Qty available + Qty to receive + Qty on order
//   Qty to order         = Qty desired - Qty to be available, when positive
// It starts with four documents and four quantities. Qty to invoice and Qty awaiting invoice appear only once
// the reader moves goods before invoicing them. The reader adds: 1 one-step invoices and write-offs,
// 2 orders (reserved, available, on order), 3 reordering (desired, to order).
// Strings looked up at run time:
void function strings() {
  Kit.t("Buying"); Kit.t("Selling"); Kit.t("Other");
};

Kit.widget("inventory-qty", function (root) {
  "use strict";
  var h = Kit.h, qty = Kit.qty;
  var frame = Kit.frame(root, Kit.t("One item: whose is it, and where is it?"));
  var levels = Kit.levels([Kit.t("the basics"), Kit.t("one-step invoices and write-offs"), Kit.t("orders"), Kit.t("reordering")], function (level) {
    if (level < 1) { invoiceDelivers = false; invoiceReceives = false; }
    if (level < 3) desired = 0;
    render();
  });

  var state, log, last;
  var amount = 10, desired = 0, invoiceDelivers = false, invoiceReceives = false;

  function reset() {
    state = { onHand: 0, deliverBalance: 0, receiveBalance: 0, seen: {}, soOrdered: 0, soInvoiced: 0, soDelivered: 0, poOrdered: 0, poInvoiced: 0, poReceived: 0 };
    log = [];
    last = null;
  }
  reset();

  function figures(s) {
    var reserved = Math.max(0, s.soOrdered - Math.max(s.soInvoiced, s.soDelivered));
    var onOrder = Math.max(0, s.poOrdered - Math.max(s.poInvoiced, s.poReceived));
    var toDeliver = Math.max(0, s.deliverBalance), toInvoice = Math.max(0, -s.deliverBalance);
    var toReceive = Math.max(0, s.receiveBalance), awaitingInvoice = Math.max(0, -s.receiveBalance);
    var available = s.onHand - toDeliver - reserved;
    var toBeAvailable = available + toReceive + onOrder;
    var toOrder = desired > 0 ? Math.max(0, desired - toBeAvailable) : 0;
    return { owned: s.onHand + s.receiveBalance - s.deliverBalance, onHand: s.onHand, toDeliver: toDeliver, toInvoice: toInvoice, toReceive: toReceive, awaitingInvoice: awaitingInvoice, reserved: reserved, available: available, onOrder: onOrder, toBeAvailable: toBeAvailable, desired: desired, toOrder: toOrder };
  }

  // Each action changes the raw state. Invoices and deliveries are matched to open orders, oldest first.
  var ACTIONS = [
    { group: "Buying", id: "po", level: 2, label: Kit.t("Purchase order"), say: Kit.t("You asked a supplier for goods. Nothing is yours yet and nothing has arrived, so only Qty on order moves."),
      run: function (s, q) { s.poOrdered += q; } },
    { group: "Buying", id: "pi", level: 0, label: Kit.t("Purchase invoice"), say: function (entry) { return invoiceReceives
        ? Kit.t("The supplier's invoice makes the goods yours, and because the invoice also acts as goods receipt they are counted as on your shelf at once.")
        : entry.after.awaitingInvoice < entry.before.awaitingInvoice
        ? Kit.t("The supplier's invoice makes the goods yours (Qty owned goes up). They had already arrived, so Qty awaiting invoice goes down and nothing is added to Qty to receive.")
        : Kit.t("The supplier's invoice makes the goods yours (Qty owned goes up), but they have not arrived: they wait in Qty to receive until a goods receipt is entered."); },
      run: function (s, q) {
        var linked = Math.min(q, Math.max(0, s.poOrdered - s.poInvoiced)); s.poInvoiced += linked;
        if (invoiceReceives) { s.onHand += q; s.poReceived += Math.min(q, Math.max(0, s.poOrdered - s.poReceived)); } else s.receiveBalance += q;
      } },
    { group: "Buying", id: "gr", level: 0, label: Kit.t("Goods receipt"), say: function (entry) { return entry.after.awaitingInvoice > entry.before.awaitingInvoice
        ? Kit.t("Goods physically arrived before the supplier's invoice. Qty on hand goes up, and because you have not been invoiced yet the goods show in Qty awaiting invoice. They are not yours yet: Qty owned does not change.")
        : Kit.t("Goods physically arrived. Qty on hand goes up and Qty to receive goes down. No money is involved: a goods receipt never touches the accounts."); },
      run: function (s, q) { s.onHand += q; s.receiveBalance -= q; s.poReceived += Math.min(q, Math.max(0, s.poOrdered - s.poReceived)); } },
    { group: "Selling", id: "so", level: 2, label: Kit.t("Sales order"), say: Kit.t("A customer ordered goods. They are still yours and still on the shelf, but they are promised: Qty reserved goes up and Qty available goes down."),
      run: function (s, q) { s.soOrdered += q; } },
    { group: "Selling", id: "si", level: 0, label: Kit.t("Sales invoice"), say: function (entry) { return invoiceDelivers
        ? Kit.t("The invoice passes ownership to the customer, and because it also acts as delivery note the goods leave the shelf at the same moment.")
        : entry.after.toInvoice < entry.before.toInvoice
        ? Kit.t("The invoice passes ownership to the customer (Qty owned goes down). The goods had already been delivered, so Qty to invoice goes down and nothing is added to Qty to deliver.")
        : Kit.t("The invoice passes ownership to the customer (Qty owned goes down), but the goods are still on your shelf: you now hold stock that is not yours, shown in Qty to deliver."); },
      run: function (s, q) {
        var linked = Math.min(q, Math.max(0, s.soOrdered - s.soInvoiced)); s.soInvoiced += linked;
        if (invoiceDelivers) { s.onHand -= q; s.soDelivered += Math.min(q, Math.max(0, s.soOrdered - s.soDelivered)); } else s.deliverBalance += q;
      } },
    { group: "Selling", id: "dn", level: 0, label: Kit.t("Delivery note"), say: function (entry) { return entry.after.toInvoice > entry.before.toInvoice
        ? Kit.t("Goods physically left before being invoiced. Qty on hand goes down, and because the customer has not been invoiced yet the goods show in Qty to invoice. They are still yours: Qty owned does not change.")
        : Kit.t("Goods physically left. Qty on hand goes down and Qty to deliver goes down. No money is involved: a delivery note never touches the accounts."); },
      run: function (s, q) { s.onHand -= q; s.deliverBalance -= q; s.soDelivered += Math.min(q, Math.max(0, s.soOrdered - s.soDelivered)); } },
    { group: "Other", id: "wo", level: 1, label: Kit.t("Inventory write-off"), say: Kit.t("Stock was lost, damaged or used up. It leaves the shelf and it is no longer yours: Qty on hand and Qty owned both go down."),
      run: function (s, q) { s.onHand -= q; } },
  ];

  var COLUMNS = [
    { id: "onHand", level: 0, label: Kit.t("Qty on hand"), note: Kit.t("physically in your warehouse") },
    { id: "toReceive", level: 0, label: Kit.t("Qty to receive"), note: Kit.t("bought, not yet arrived") },
    { id: "awaitingInvoice", level: 0, optional: true, label: Kit.t("Qty awaiting invoice"), note: Kit.t("arrived, not yet invoiced by the supplier") },
    { id: "toDeliver", level: 0, label: Kit.t("Qty to deliver"), note: Kit.t("sold, not yet handed over") },
    { id: "toInvoice", level: 0, optional: true, label: Kit.t("Qty to invoice"), note: Kit.t("handed over, not yet invoiced") },
    { id: "owned", level: 0, label: Kit.t("Qty owned"), note: Kit.t("on hand + to receive − to deliver"), strong: true },
    { id: "reserved", level: 2, label: Kit.t("Qty reserved"), note: Kit.t("on sales orders, not yet invoiced or delivered") },
    { id: "available", level: 2, label: Kit.t("Qty available"), note: Kit.t("on hand − to deliver − reserved") },
    { id: "onOrder", level: 2, label: Kit.t("Qty on order"), note: Kit.t("on purchase orders, not yet invoiced or received") },
    { id: "toBeAvailable", level: 2, label: Kit.t("Qty to be available"), note: Kit.t("available + to receive + on order") },
    { id: "desired", level: 3, label: Kit.t("Qty desired"), note: Kit.t("the reorder point you set") },
    { id: "toOrder", level: 3, label: Kit.t("Qty to order"), note: Kit.t("desired − to be available") },
  ];

  function act(action) {
    var before = figures(state);
    action.run(state, amount);
    var after = figures(state);
    // The two extra quantities stay out of sight until goods move before their invoice.
    if (after.toInvoice) state.seen.toInvoice = true;
    if (after.awaitingInvoice) state.seen.awaitingInvoice = true;
    last = { action: action, before: before, after: after, q: amount, label: action.id === "si" && invoiceDelivers ? Kit.t("{0} (also acts as delivery note)", action.label) : action.id === "pi" && invoiceReceives ? Kit.t("{0} (also acts as goods receipt)", action.label) : action.label };
    log.push(last);
    render();
  }

  function render() {
    var now = figures(state);
    var level = levels.level();
    Kit.clear(frame.body);
    frame.body.appendChild(levels.element);
    Kit.clear(frame.actions);
    frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", disabled: !log.length, onclick: function () { reset(); render(); } }, Kit.t("Start again")));

    var qtyInput = h("input.widget-input.!w-20", { type: "number", min: 1, step: 1, value: amount, oninput: function () { amount = Math.max(1, parseInt(qtyInput.value, 10) || 1); } });
    var desiredInput = h("input.widget-input.!w-20", { type: "number", min: 0, step: 1, value: desired, oninput: function () { desired = Math.max(0, parseInt(desiredInput.value, 10) || 0); renderCards(); } });

    frame.body.appendChild(h("div.flex.flex-wrap.items-end.gap-x-6.gap-y-3",
      h("label", h("span.widget-label", Kit.t("Quantity for the next document")), qtyInput),
      level >= 3 ? h("label", h("span.widget-label", Kit.t("Reorder point (Qty desired)")), desiredInput) : null));

    ["Buying", "Selling", "Other"].forEach(function (group) {
      var buttons = ACTIONS.filter(function (a) { return a.group === group && a.level <= level; }).map(function (action) {
        return h("button.widget-btn", { type: "button", onclick: function () { act(action); } }, "+ " + action.label);
      });
      if (!buttons.length) return;
      var option = null;
      if (level < 1) option = null;
      else if (group === "Buying") option = h("label.flex.items-center.gap-1.5.text-xs.text-slate-600", h("input", { type: "checkbox", checked: invoiceReceives, onchange: function (e) { invoiceReceives = e.target.checked; } }), Kit.t("Invoice also acts as goods receipt"));
      else if (group === "Selling") option = h("label.flex.items-center.gap-1.5.text-xs.text-slate-600", h("input", { type: "checkbox", checked: invoiceDelivers, onchange: function (e) { invoiceDelivers = e.target.checked; } }), Kit.t("Invoice also acts as delivery note"));
      frame.body.appendChild(h("div", h("div.widget-label", Kit.t(group)), h("div.flex.flex-wrap.items-center.gap-2", buttons, option)));
    });

    var say = h("div.widget-say");
    if (last) {
      var text = typeof last.action.say === "function" ? last.action.say(last) : last.action.say;
      say.appendChild(h("strong", Kit.t("{0} for {1}.", last.label, qty(last.q)) + " "));
      say.appendChild(document.createTextNode(text));
    } else {
      say.appendChild(document.createTextNode(level < 2
        ? Kit.t("Start with an empty shelf. An invoice changes who owns the goods. A goods receipt or delivery note changes where they are. Click a purchase invoice, then a goods receipt, then a sales invoice, then a delivery note, and watch which number each one moves.")
        : Kit.t("A typical purchase is: purchase order, then purchase invoice, then goods receipt. A typical sale is: sales order, then sales invoice, then delivery note. Try them in a different order too.")));
    }
    frame.body.appendChild(say);

    var extra = state.seen.toInvoice || state.seen.awaitingInvoice;
    var cards = h("div.grid.grid-cols-2.gap-2", { class: level < 2 && !extra ? "sm:grid-cols-4" : "sm:grid-cols-3 lg:grid-cols-5" });
    frame.body.appendChild(cards);

    function renderCards() {
      var f = figures(state);
      Kit.clear(cards);
      COLUMNS.forEach(function (column) {
        if (column.level > level) return;
        if (column.optional && !state.seen[column.id]) return;
        var value = f[column.id];
        var delta = last ? last.after[column.id] - last.before[column.id] : 0;
        var blank = (column.id === "toOrder" || column.id === "desired") && value === 0;
        var card = h("div.rounded-lg.border.p-2.5", { class: column.strong ? "border-indigo-300 bg-indigo-50/60" : "border-slate-200" },
          h("div.text-xs.font-semibold.text-slate-600", column.label),
          h("div.flex.items-baseline.gap-2",
            h("span.text-2xl.font-semibold.tabular-nums", { class: value < 0 ? "text-rose-600" : "text-slate-900" }, blank ? "–" : qty(value)),
            delta ? h("span.text-xs.font-bold.tabular-nums", { class: delta > 0 ? "text-emerald-600" : "text-rose-600" }, (delta > 0 ? "+" : "−") + qty(Math.abs(delta))) : null),
          h("div.text-[11px].leading-4.text-slate-500", column.id === "owned" && extra ? Kit.t("on hand + to receive − awaiting invoice − to deliver + to invoice") : column.note));
        if (delta) Kit.flash(card);
        cards.appendChild(card);
      });
    }
    renderCards();

    if (now.onHand < 0) frame.body.appendChild(h("p.text-xs.font-semibold.text-rose-600", Kit.t("Qty on hand is negative: more has left the shelf than ever arrived. Manager allows this and shows the figure in red, because it usually means a goods receipt or a purchase is missing.")));

    if (log.length) {
      frame.body.appendChild(h("div.widget-panel",
        h("div.widget-panel-title", Kit.t("What you recorded")),
        h("div.overflow-x-auto", h("table",
          h("thead", h("tr", h("th", Kit.t("Document")), h("th.num", Kit.t("Qty")), h("th.num", Kit.t("On hand")), h("th.num", Kit.t("To receive")), state.seen.awaitingInvoice ? h("th.num", Kit.t("Awaiting invoice")) : null, h("th.num", Kit.t("To deliver")), state.seen.toInvoice ? h("th.num", Kit.t("To invoice")) : null, h("th.num", Kit.t("Owned")), level >= 2 ? [h("th.num", Kit.t("Reserved")), h("th.num", Kit.t("On order"))] : null)),
          h("tbody", log.map(function (entry) {
            function d(id) { var x = entry.after[id] - entry.before[id]; return h("td.num", { class: x > 0 ? "text-emerald-700" : x < 0 ? "text-rose-600" : "text-slate-300" }, x ? (x > 0 ? "+" : "−") + qty(Math.abs(x)) : "·"); }
            return h("tr", h("td", entry.label), h("td.num", qty(entry.q)), d("onHand"), d("toReceive"), state.seen.awaitingInvoice ? d("awaitingInvoice") : null, d("toDeliver"), state.seen.toInvoice ? d("toInvoice") : null, d("owned"), level >= 2 ? [d("reserved"), d("onOrder")] : null);
          })),
          h("tfoot", h("tr.font-semibold", h("td", Kit.t("Now")), h("td"), h("td.num", qty(now.onHand)), h("td.num", qty(now.toReceive)), state.seen.awaitingInvoice ? h("td.num", qty(now.awaitingInvoice)) : null, h("td.num", qty(now.toDeliver)), state.seen.toInvoice ? h("td.num", qty(now.toInvoice)) : null, h("td.num", qty(now.owned)), level >= 2 ? [h("td.num", qty(now.reserved)), h("td.num", qty(now.onOrder))] : null))))));
    }
  }

  render();
});
