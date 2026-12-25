// Multi-currency example: a business that keeps its books in USD invoices a customer 1,000 EUR.
// Move the exchange rates and watch what Manager reports. Follows Manager's own rules:
//   - the invoice is recorded at the rate on its own date and keeps that value in the books,
//   - every report revalues the open foreign balance at the latest rate on or before the report date,
//   - the difference goes to the one account "Foreign exchange gains (losses)".
Kit.widget("currency", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;
  var frame = Kit.frame(root, Kit.t("An invoice in euros, books in dollars"));

  // Starts with two rates (invoice and payment). The reader adds: 1 a month-end report in between, 2 an unpaid invoice.
  var levels = Kit.levels([Kit.t("the basics"), Kit.t("a month-end report"), Kit.t("an unpaid invoice")], function (level) {
    if (level < 2) { state.paid = true; paidBox.checked = true; }
    render();
  });
  var state = { amount: 1000, invoiceRate: 1.10, janRate: 1.12, paid: true, payRate: 1.15 };

  function slider(label, key, min, max, step) {
    var out = h("span.font-semibold.tabular-nums.text-slate-900", "");
    var input = h("input.w-full.accent-indigo-600", { type: "range", min: min, max: max, step: step, value: state[key], oninput: function () { state[key] = parseFloat(input.value); render(); } });
    return { element: h("label.block", h("span.flex.justify-between.text-xs.font-semibold.text-slate-600", h("span", label), out), input), out: out, input: input };
  }

  var sInvoice = slider(Kit.t("10 January: rate when the invoice is issued"), "invoiceRate", 0.9, 1.3, 0.01);
  var sJan = slider(Kit.t("31 January: rate at the end of the month"), "janRate", 0.9, 1.3, 0.01);
  var sPay = slider(Kit.t("15 February: rate the bank gives when the customer pays"), "payRate", 0.9, 1.3, 0.01);
  var paidBox = h("input", { type: "checkbox", checked: state.paid, onchange: function () { state.paid = paidBox.checked; render(); } });
  var paidLabel = h("label.mt-1.flex.items-center.gap-1.5.text-xs.text-slate-600", paidBox, Kit.t("The customer pays in February"));
  var controls = h("div.grid.gap-4", sInvoice.element, sJan.element, h("div", sPay.element, paidLabel));
  var output = h("div.space-y-4");
  frame.body.appendChild(levels.element);
  frame.body.appendChild(controls);
  frame.body.appendChild(output);

  function signed(value) { return (value > 0 ? "+" : value < 0 ? "−" : "") + money(Math.abs(value)); }
  function gainOrLoss(value) {
    return value > 0 ? Kit.t("The extra {0} is a foreign exchange gain.", money(Math.abs(value))) : Kit.t("The missing {0} is a foreign exchange loss.", money(Math.abs(value)));
  }
  function tone(value) { return value > 0 ? "text-emerald-700" : value < 0 ? "text-rose-600" : "text-slate-500"; }

  function render() {
    var level = levels.level();
    controls.className = "grid gap-4 " + (level >= 1 ? "md:grid-cols-3" : "md:grid-cols-2");
    sJan.element.style.display = level >= 1 ? "" : "none";
    paidLabel.style.display = level >= 2 ? "" : "none";
    var eur = state.amount;
    sInvoice.out.textContent = "1 EUR = " + state.invoiceRate.toFixed(2) + " USD";
    sJan.out.textContent = "1 EUR = " + state.janRate.toFixed(2) + " USD";
    sPay.out.textContent = "1 EUR = " + state.payRate.toFixed(2) + " USD";
    sPay.input.disabled = !state.paid;

    var booked = Kit.round(eur * state.invoiceRate);          // Dr Accounts receivable / Cr Sales
    var janValue = Kit.round(eur * state.janRate);            // what the balance sheet shows on 31 Jan
    var janGain = janValue - booked;
    var received = Kit.round(eur * state.payRate);            // USD that reach the bank
    var febValue = state.paid ? 0 : Kit.round(eur * state.payRate); // unpaid: revalued at the latest rate
    var totalGain = state.paid ? received - booked : febValue - booked;
    var febGain = totalGain - janGain;

    Kit.clear(output);

    output.appendChild(h("div.widget-panel",
      h("div.widget-panel-title", Kit.t("What is recorded")),
      h("div.overflow-x-auto", h("table",
        h("thead", h("tr", h("th", Kit.t("Date")), h("th", Kit.t("Document")), h("th", Kit.t("Account")), h("th.num", "EUR"), h("th.num", Kit.t("Debit USD")), h("th.num", Kit.t("Credit USD")))),
        h("tbody",
          h("tr", h("td", Kit.t("10 Jan")), h("td", Kit.t("Sales invoice")), h("td", Kit.t("Accounts receivable")), h("td.num", money(eur)), h("td.num", money(booked)), h("td.num", "")),
          h("tr", h("td"), h("td"), h("td.ps-8", Kit.t("Sales")), h("td.num", ""), h("td.num", ""), h("td.num", money(booked))),
          state.paid ? [
            h("tr", h("td", Kit.t("15 Feb")), h("td", Kit.t("Receipt")), h("td", Kit.t("Cash & cash equivalents (USD bank account)")), h("td.num", ""), h("td.num", money(received)), h("td.num", "")),
            h("tr", h("td"), h("td"), h("td.ps-8", Kit.t("Accounts receivable")), h("td.num", "−" + money(eur)), h("td.num", ""), h("td.num", money(received))),
          ] : null))),
      h("p.px-3.py-2.text-xs.text-slate-500", Kit.t("That is all you enter. Manager never asks you to post an exchange difference: it works the difference out each time a report is opened."))));

    function card(title, rows) {
      return h("div.widget-panel", h("div.widget-panel-title", title), h("table", h("tbody", rows.map(function (r) {
        return h("tr", { class: r[3] ? "font-semibold" : "" }, h("td", r[0], r[4] ? h("span.block.text-xs.font-normal.text-slate-500", r[4]) : null), h("td.num", { class: r[2] || "" }, r[1]));
      }))));
    }

    if (level < 1) {
      output.appendChild(card(Kit.t("The result"), [
        [Kit.t("Sales recorded on 10 January"), money(booked), "", false, money(eur) + " EUR × " + state.invoiceRate.toFixed(2)],
        [Kit.t("Dollars received on 15 February"), money(received), "", false, money(eur) + " EUR × " + state.payRate.toFixed(2)],
        [Kit.t("Foreign exchange gain (loss)"), signed(totalGain), tone(totalGain), true, Kit.t("the difference between the two")],
      ]));
      output.appendChild(h("div.widget-say", totalGain === 0
        ? Kit.t("The rate was the same on both days, so you received exactly what you recorded. No gain, no loss.")
        : Kit.t("You recorded {0} USD of sales, but the euros turned into {1} USD.", money(booked), money(received)) + " " + gainOrLoss(totalGain) + " " + Kit.t("Manager works it out by itself. Next, add a month-end report to see what happens while the invoice is still unpaid.")));
      return;
    }

    output.appendChild(h("div.grid.gap-4.md:grid-cols-2",
      card(Kit.t("Reports as at 31 January"), [
        [Kit.t("Accounts receivable"), money(janValue), "", false, money(eur) + " EUR × " + state.janRate.toFixed(2)],
        [Kit.t("Sales (January)"), money(booked), "", false, Kit.t("fixed at the invoice-date rate")],
        [Kit.t("Foreign exchange gains (losses), January"), signed(janGain), tone(janGain), true, Kit.t("not yet in the bank: unrealized")],
      ]),
      card(Kit.t("Reports as at 28 February"), [
        [Kit.t("Accounts receivable"), money(febValue), "", false, state.paid ? Kit.t("the invoice is paid") : Kit.t("{0} EUR × {1} (latest rate)", money(eur), state.payRate.toFixed(2))],
        state.paid ? [Kit.t("Cash & cash equivalents"), money(received), "", false, Kit.t("what actually arrived")] : [Kit.t("Cash & cash equivalents"), money(0), "", false, Kit.t("nothing received yet")],
        [Kit.t("Foreign exchange gains (losses), February"), signed(febGain), tone(febGain), true, Kit.t("only the movement since 31 January")],
        [Kit.t("Foreign exchange gains (losses), year to date"), signed(totalGain), tone(totalGain), true, state.paid ? Kit.t("now realized: {0} received for an invoice booked at {1}", money(received), money(booked)) : Kit.t("still unrealized")],
      ])));

    var text;
    if (totalGain === 0) text = Kit.t("The rate ended where it started, so there is no gain or loss overall.");
    else if (state.paid) text = Kit.t("You booked {0} USD of sales but the bank gave you {1} USD.", money(booked), money(received)) + " " + gainOrLoss(totalGain) + (janGain !== 0 ? " " + Kit.t("Part of it ({0}) already showed in January's report, when the invoice was still unpaid.", signed(janGain)) : "");
    else if (totalGain > 0) text = Kit.t("The customer still owes 1,000 EUR. In your books that debt is now worth {0} USD instead of {1}, a gain of {2} that could still change before they pay.", money(febValue), money(booked), money(Math.abs(totalGain)));
    else text = Kit.t("The customer still owes 1,000 EUR. In your books that debt is now worth {0} USD instead of {1}, a loss of {2} that could still change before they pay.", money(febValue), money(booked), money(Math.abs(totalGain)));
    output.appendChild(h("div.widget-say", text));
  }
  render();
});
