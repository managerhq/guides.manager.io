// Bank reconciliation practice: the bank statement on the left, the same account in Manager on the right.
// It starts with one thing wrong in Manager (a bank fee not recorded). The reader adds a mistyped amount,
// then a cheque the bank has not processed. Fix them until the discrepancy is zero.
// Manager's rule: discrepancy = statement balance - total of transactions cleared on or before the statement date.
// Strings looked up at run time:
void function strings() {
  Kit.t("1 Jun"); Kit.t("3 Jun"); Kit.t("12 Jun"); Kit.t("19 Jun"); Kit.t("28 Jun"); Kit.t("30 Jun");
  Kit.t("Opening balance"); Kit.t("Rent"); Kit.t("Blue Harbour Café"); Kit.t("Office supplies"); Kit.t("Account fee"); Kit.t("Cheque 114 to a supplier");
};

Kit.widget("reconciliation", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;
  var frame = Kit.frame(root, Kit.t("Reconcile the June statement"));

  var STATEMENT = [
    { date: "1 Jun", text: "Opening balance", amount: 5000 },
    { date: "3 Jun", text: "Rent", amount: -800 },
    { date: "12 Jun", text: "Blue Harbour Café", amount: 1200 },
    { date: "19 Jun", text: "Office supplies", amount: -45 },
    { date: "30 Jun", text: "Account fee", amount: -15 },
  ];
  var START = [
    { date: "1 Jun", text: "Opening balance", amount: 5000, cleared: true, fixed: true },
    { date: "3 Jun", text: "Rent", amount: -800, cleared: true },
    { date: "12 Jun", text: "Blue Harbour Café", amount: 1200, cleared: true },
    { date: "19 Jun", text: "Office supplies", amount: -54, cleared: true },
    { date: "28 Jun", text: "Cheque 114 to a supplier", amount: -300, cleared: true },
  ];
  var rows, message;
  var levels = Kit.levels([Kit.t("the basics"), Kit.t("a mistyped amount"), Kit.t("a cheque not yet banked")], function () { reset(); render(); });

  function reset() {
    var level = levels.level();
    rows = START.filter(function (r) { return level >= 2 || r.text.indexOf("Cheque") !== 0; }).map(function (r) {
      var copy = Object.assign({}, r);
      if (level < 1 && copy.text === "Office supplies") copy.amount = -45;
      return copy;
    });
    message = [Kit.t("One thing is wrong on the Manager side."), Kit.t("Two things are wrong on the Manager side."), Kit.t("Three things are wrong on the Manager side.")][level] + " " + Kit.t("Compare the two lists line by line and use the buttons to fix what you find.");
  }
  reset();

  function sum(list) { return list.reduce(function (t, r) { return t + r.amount; }, 0); }
  function onStatement(text) { return STATEMENT.filter(function (s) { return s.text === text; })[0]; }
  function inManager(text) { return rows.filter(function (r) { return r.text === text; })[0]; }
  function signed(v) { return (v < 0 ? "−" : "") + money(Math.abs(v)); }

  function render() {
    var statementBalance = sum(STATEMENT);
    var cleared = sum(rows.filter(function (r) { return r.cleared; }));
    var pending = sum(rows.filter(function (r) { return !r.cleared; }));
    var discrepancy = statementBalance - cleared;

    var level = levels.level();
    Kit.clear(frame.body);
    Kit.clear(frame.actions);
    frame.body.appendChild(levels.element);
    frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", onclick: function () { reset(); render(); } }, Kit.t("Start again")));

    var left = h("div.widget-panel",
      h("div.widget-panel-title", Kit.t("Bank statement, 30 June")),
      h("table", h("tbody", STATEMENT.map(function (s) {
        var missing = !inManager(s.text);
        return h("tr", h("td.text-slate-500.whitespace-nowrap", Kit.t(s.date)), h("td", Kit.t(s.text),
          missing ? h("button.widget-btn.mt-1.block.!px-2.!py-0.5.!text-xs", { type: "button", onclick: function () {
            rows.push({ date: s.date, text: s.text, amount: s.amount, cleared: true });
            message = Kit.t("You recorded “{0}” in Manager as a payment. Banks often add fees and interest that you only learn about from the statement.", Kit.t(s.text));
            render();
          } }, Kit.t("Record in Manager")) : null), h("td.num", signed(s.amount)));
      })), h("tfoot", h("tr.font-bold", h("td", { colSpan: 2 }, Kit.t("Statement balance")), h("td.num", money(statementBalance))))));

    var right = h("div.widget-panel",
      h("div.widget-panel-title", Kit.t("The same account in Manager")),
      h("table", h("tbody", rows.map(function (r, index) {
        var match = onStatement(r.text);
        var buttons = [];
        if (!r.fixed) {
          if (level >= 2) buttons.push(h("button.widget-btn.!px-2.!py-0.5.!text-xs", { type: "button", onclick: function () {
            r.cleared = !r.cleared;
            message = r.cleared ? Kit.t("“{0}” is marked as cleared again, so it counts towards the cleared balance.", Kit.t(r.text))
              : Kit.t("“{0}” is now pending. It stays in your books on {1} but is left out of the cleared balance until the bank processes it.", Kit.t(r.text), Kit.t(r.date));
            render();
          } }, r.cleared ? Kit.t("Set pending") : Kit.t("Set cleared")));
          if (match && match.amount !== r.amount) buttons.push(h("button.widget-btn.!px-2.!py-0.5.!text-xs", { type: "button", onclick: function () {
            message = Kit.t("Amount corrected from {0} to {1}. Two swapped digits always give a difference that divides by 9.", money(Math.abs(r.amount)), money(Math.abs(match.amount)));
            r.amount = match.amount; render();
          } }, Kit.t("Correct the amount")));
          if (level >= 2) buttons.push(h("button.widget-btn.!px-2.!py-0.5.!text-xs", { type: "button", onclick: function () {
            rows.splice(index, 1);
            message = Kit.t("You deleted “{0}”. Delete only transactions that never happened, such as duplicates.", Kit.t(r.text));
            render();
          } }, Kit.t("Delete")));
        }
        return h("tr", { class: r.cleared ? "" : "text-slate-400" }, h("td.whitespace-nowrap", { class: r.cleared ? "text-slate-500" : "" }, Kit.t(r.date)),
          h("td", Kit.t(r.text), r.cleared ? null : h("span.ms-1.rounded.bg-amber-100.px-1.5.py-0.5.text-[10px].font-bold.uppercase.text-amber-800", Kit.t("Pending")),
            buttons.length ? h("div.mt-1.flex.flex-wrap.gap-1", buttons) : null),
          h("td.num", signed(r.amount)));
      })), h("tfoot",
        h("tr.font-bold", h("td", { colSpan: 2 }, Kit.t("Cleared balance")), h("td.num", money(cleared))),
        pending ? h("tr.text-slate-500", h("td", { colSpan: 2 }, Kit.t("Pending")), h("td.num", signed(pending))) : null,
        h("tr.font-semibold", h("td", { colSpan: 2 }, Kit.t("Actual balance (in your books)")), h("td.num", money(cleared + pending))))));

    frame.body.appendChild(h("div.grid.gap-4.md:grid-cols-2", left, right));

    var done = discrepancy === 0;
    frame.body.appendChild(h("div.flex.flex-wrap.items-center.gap-x-6.gap-y-2.rounded-lg.border.p-3", { class: done ? "border-emerald-300 bg-emerald-50" : "border-rose-200 bg-rose-50" },
      h("div", h("div.text-xs.font-semibold.text-slate-600", Kit.t("Statement balance")), h("div.text-lg.font-semibold.tabular-nums", money(statementBalance))),
      h("div", h("div.text-xs.font-semibold.text-slate-600", Kit.t("Cleared balance")), h("div.text-lg.font-semibold.tabular-nums", money(cleared))),
      h("div", h("div.text-xs.font-semibold.text-slate-600", Kit.t("Discrepancy")), h("div.text-lg.font-semibold.tabular-nums", { class: done ? "text-emerald-700" : "text-rose-600" }, signed(discrepancy))),
      h("div.ms-auto.rounded.px-2.5.py-1.text-sm.font-bold.text-white", { class: done ? "bg-emerald-600" : "bg-rose-500" }, done ? Kit.t("Reconciled") : Kit.t("Not reconciled"))));

    frame.body.appendChild(h("div.widget-say", done
      ? (pending ? Kit.t("Reconciled. The books say {0} and the bank says {1}. Both are right: the difference is the cheque the supplier has not banked yet.", money(cleared + pending), money(statementBalance))
        : Kit.t("Reconciled. Everything the bank processed is in Manager with the same amount, so the cleared balance equals the statement balance.") + (level < 2 ? " " + Kit.t("Add the next complication to practise something harder.") : ""))
      : message));
  }
  render();
});
