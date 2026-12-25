// Accrual basis versus cash basis: move the dates of an invoice and of its payment and compare the
// profit each method reports per month. Under cash basis Manager recognises an invoice in proportion
// to the amount paid, so a half-paid invoice shows half of its income.
// Strings looked up at run time:
void function strings() {
  Kit.t("January"); Kit.t("February"); Kit.t("March"); Kit.t("April");
};

Kit.widget("cash-accrual", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;
  var frame = Kit.frame(root, Kit.t("Same business, two ways to count"));
  var MONTHS = ["January", "February", "March", "April"];
  var state = { invoiceMonth: 0, firstMonth: 1, firstShare: 50, restMonth: 2, billMonth: 0, billPaid: 1 };

  function pick(label, key, from) {
    var select = h("select.widget-input", { onchange: function () { state[key] = parseInt(select.value, 10); render(); } },
      MONTHS.map(function (name, i) { return i >= (from || 0) ? h("option", { value: i, selected: state[key] === i }, Kit.t(name)) : null; }));
    return h("label.block", h("span.widget-label", label), select);
  }

  var output = h("div.space-y-4");
  // Starts with one invoice paid in one go. The reader adds: 1 part payments, 2 a supplier bill and rent.
  var levels = Kit.levels([Kit.t("the basics"), Kit.t("part payments"), Kit.t("a supplier bill and rent")], function (level) {
    if (level >= 1 && state.firstShare === 0) state.firstShare = 50;
    render();
  });

  function render() {
    var level = levels.level();
    if (level < 1) { state.firstShare = 0; state.firstMonth = state.invoiceMonth; }
    // keep dates in order
    if (state.firstMonth < state.invoiceMonth) state.firstMonth = state.invoiceMonth;
    if (state.restMonth < state.firstMonth) state.restMonth = state.firstMonth;
    if (state.billPaid < state.billMonth) state.billPaid = state.billMonth;

    Kit.clear(frame.body);
    frame.body.appendChild(levels.element);
    var share = h("input.w-full.accent-indigo-600", { type: "range", min: 0, max: 100, step: 25, value: state.firstShare, oninput: function () { state.firstShare = parseInt(share.value, 10); render(); } });
    frame.body.appendChild(h("div.grid.gap-4.md:grid-cols-2",
      h("div.space-y-3.rounded-lg.border.border-slate-200.p-3",
        h("div.font-semibold.text-slate-900", Kit.t("You invoice a customer 4,000")),
        level < 1
          ? h("div.grid.grid-cols-2.gap-2", pick(Kit.t("Invoiced in"), "invoiceMonth"), pick(Kit.t("Customer pays in"), "restMonth", state.invoiceMonth))
          : h("div.grid.grid-cols-3.gap-2", pick(Kit.t("Invoiced in"), "invoiceMonth"), pick(Kit.t("First payment"), "firstMonth", state.invoiceMonth), pick(Kit.t("Rest paid"), "restMonth", state.firstMonth)),
        level < 1 ? null : h("label.block", h("span.flex.justify-between.text-xs.font-semibold.text-slate-600", h("span", Kit.t("Size of the first payment")), h("span.text-slate-900", state.firstShare + "% = " + money(4000 * state.firstShare / 100))), share)),
      level < 2 ? null : h("div.space-y-3.rounded-lg.border.border-slate-200.p-3",
        h("div.font-semibold.text-slate-900", Kit.t("A supplier bills you 1,500")),
        h("div.grid.grid-cols-2.gap-2", pick(Kit.t("Bill dated"), "billMonth"), pick(Kit.t("You pay it in"), "billPaid", state.billMonth)),
        h("p.text-xs.text-slate-500", Kit.t("Rent of 500 is paid from the bank every month, so both methods treat it the same.")))));
    frame.body.appendChild(output);

    var rent = level >= 2 ? 500 : 0, bill = level >= 2 ? 1500 : 0;
    var accrual = MONTHS.map(function () { return { income: 0, expense: rent }; });
    var cash = MONTHS.map(function () { return { income: 0, expense: rent }; });
    accrual[state.invoiceMonth].income += 4000;
    accrual[state.billMonth].expense += bill;
    var first = 4000 * state.firstShare / 100;
    cash[state.firstMonth].income += first;
    cash[state.restMonth].income += 4000 - first;
    cash[state.billPaid].expense += bill;

    function table(title, data, note) {
      var total = 0;
      var max = 4000;
      return h("div.widget-panel", h("div.widget-panel-title", title),
        h("table", h("thead", h("tr", h("th", Kit.t("Month")), h("th.num", Kit.t("Income")), h("th.num", Kit.t("Expenses")), h("th.num", Kit.t("Profit")), h("th"))),
          h("tbody", data.map(function (m, i) {
            var profit = m.income - m.expense; total += profit;
            return h("tr", h("td", Kit.t(MONTHS[i])), h("td.num", money(m.income, true)), h("td.num", money(m.expense, true)),
              h("td.num.font-semibold", { class: profit < 0 ? "text-rose-600" : "text-slate-900" }, money(profit)),
              h("td.w-24", h("div.flex.h-3.items-center", h("div.h-3.rounded-sm", { class: profit < 0 ? "bg-rose-400" : "bg-emerald-500", style: "width:" + Math.min(100, Math.abs(profit) / max * 100) + "%" }))));
          })),
          h("tfoot", h("tr.font-bold", h("td", Kit.t("Four months")), h("td"), h("td"), h("td.num", money(total)), h("td")))),
        h("p.px-3.py-2.text-xs.text-slate-500", note));
    }

    Kit.clear(output);
    output.appendChild(h("div.grid.gap-4.md:grid-cols-2",
      table(Kit.t("Accrual basis"), accrual, Kit.t("Income counts when you invoice. Expenses count when the bill is dated.")),
      table(Kit.t("Cash basis"), cash, Kit.t("Income and expenses count when, and as far as, money changes hands."))));
    output.appendChild(h("div.widget-say", Kit.t("Over the four months both methods reach the same total profit. They only disagree about which month it belongs to. In Manager you do not choose a method when you enter transactions: you choose it on each report, under Accounting method.")));
  }
  render();
});
