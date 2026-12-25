// Double-entry playground: pick everyday business events and watch the journal entry,
// the account balances and the two financial statements change.
// It starts small (five events, the entry and the equation) and the reader adds the rest:
//   level 1: the two reports   level 2: credit and loans   level 3: stock
Kit.widget("ledger", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;

  var ACCOUNTS = [
    { id: "cash", name: Kit.t("Cash & cash equivalents"), type: "asset", level: 0 },
    { id: "ar", name: Kit.t("Accounts receivable"), type: "asset", level: 2, hint: Kit.t("money customers owe you") },
    { id: "stock", name: Kit.t("Inventory on hand"), type: "asset", level: 3, hint: Kit.t("goods waiting to be sold") },
    { id: "equipment", name: Kit.t("Equipment"), type: "asset", level: 0 },
    { id: "ap", name: Kit.t("Accounts payable"), type: "liability", level: 3, hint: Kit.t("money you owe suppliers") },
    { id: "loan", name: Kit.t("Bank loan"), type: "liability", level: 2 },
    { id: "capital", name: Kit.t("Owner's capital"), type: "equity", level: 0, hint: Kit.t("what the owner put in, less what they took out") },
    { id: "sales", name: Kit.t("Sales"), type: "income", level: 0 },
    { id: "cogs", name: Kit.t("Cost of goods sold"), type: "expense", level: 3 },
    { id: "rent", name: Kit.t("Rent"), type: "expense", level: 0 },
    { id: "wages", name: Kit.t("Wages"), type: "expense", level: 0 },
  ];
  var byId = {};
  ACCOUNTS.forEach(function (account) { byId[account.id] = account; });

  // lines: [account, debit, credit]. An event is offered from level `from` up to level `to`.
  var EVENTS = [
    { id: "invest", from: 0, label: Kit.t("Owner puts in 10,000"), lines: [["cash", 10000, 0], ["capital", 0, 10000]],
      why: Kit.t("The bank balance goes up, so the asset Cash & cash equivalents is debited. The money came from the owner, so the business now owes it back to them one day: Owner's capital is credited. Nothing was earned, so there is no profit.") },
    { id: "loan", from: 2, label: Kit.t("Borrow 5,000 from the bank"), lines: [["cash", 5000, 0], ["loan", 0, 5000]],
      why: Kit.t("More cash (debit an asset), and a new debt of the same size (credit a liability). Borrowing is not income.") },
    { id: "oven", from: 0, label: Kit.t("Buy an oven for 3,000"), lines: [["equipment", 3000, 0], ["cash", 0, 3000]],
      why: Kit.t("One asset is swapped for another: Equipment goes up (debit), Cash & cash equivalents goes down (credit). Total assets do not change, and neither does profit. The oven will become an expense slowly, through depreciation.") },
    { id: "buystock", from: 3, label: Kit.t("Buy 800 of flour on credit"), lines: [["stock", 800, 0], ["ap", 0, 800]],
      why: Kit.t("The flour is on your shelf (debit Inventory on hand) but you have not paid yet, so you owe the supplier (credit Accounts payable). No expense yet: the flour becomes an expense when the cakes are sold.") },
    { id: "invoice", from: 2, to: 2, label: Kit.t("Invoice a café 1,200 for cakes"), lines: [["ar", 1200, 0], ["sales", 0, 1200]],
      why: Kit.t("You earned 1,200 even though no money arrived. The café owes you (debit Accounts receivable, an asset) and that is income (credit Sales). Profit rises now, not when they pay.") },
    { id: "invoice", from: 3, label: Kit.t("Invoice a café 1,200 for cakes"), needs: { stock: 500 }, lines: [["ar", 1200, 0], ["sales", 0, 1200], ["cogs", 500, 0], ["stock", 0, 500]],
      why: Kit.t("Two things happen. You earned 1,200 even though no money arrived: the café owes you (debit Accounts receivable) and that is income (credit Sales). And 500 of ingredients left the shelf (credit Inventory on hand) and became an expense (debit Cost of goods sold). Profit rises by 700.") },
    { id: "getpaid", from: 2, label: Kit.t("The café pays 1,200"), needs: { ar: 1200 }, lines: [["cash", 1200, 0], ["ar", 0, 1200]],
      why: Kit.t("Cash goes up (debit) and the customer's debt disappears (credit Accounts receivable). Profit does not move: the income was already counted when you invoiced.") },
    { id: "cashsale", from: 0, to: 2, label: Kit.t("Sell 400 of bread for cash"), lines: [["cash", 400, 0], ["sales", 0, 400]],
      why: Kit.t("A sale paid on the spot. The bank balance goes up (debit Cash & cash equivalents) and you earned income (credit Sales). Profit rises by 400.") },
    { id: "cashsale", from: 3, label: Kit.t("Sell 400 of bread for cash"), needs: { stock: 150 }, lines: [["cash", 400, 0], ["sales", 0, 400], ["cogs", 150, 0], ["stock", 0, 150]],
      why: Kit.t("A sale paid on the spot: Cash & cash equivalents is debited and Sales credited. The bread cost 150 to make, which moves from Inventory on hand to Cost of goods sold.") },
    { id: "paysupplier", from: 3, label: Kit.t("Pay the supplier 800"), needs: { ap: 800, cash: 800 }, lines: [["ap", 800, 0], ["cash", 0, 800]],
      why: Kit.t("The debt is settled (debit Accounts payable) with money from the bank (credit Cash & cash equivalents). No expense here either: paying a debt is not a cost.") },
    { id: "rent", from: 0, label: Kit.t("Pay 600 rent"), needs: { cash: 600 }, lines: [["rent", 600, 0], ["cash", 0, 600]],
      why: Kit.t("Rent is used up straight away, so it is an expense (debit Rent). Cash & cash equivalents goes down (credit). Profit falls by 600.") },
    { id: "wages", from: 0, label: Kit.t("Pay 900 wages"), needs: { cash: 900 }, lines: [["wages", 900, 0], ["cash", 0, 900]],
      why: Kit.t("An expense (debit Wages) paid from the bank (credit Cash & cash equivalents). Profit falls by 900.") },
    { id: "repay", from: 2, label: Kit.t("Repay 1,000 of the loan"), needs: { loan: 1000, cash: 1000 }, lines: [["loan", 1000, 0], ["cash", 0, 1000]],
      why: Kit.t("The debt shrinks (debit Bank loan) and so does the bank balance (credit Cash & cash equivalents). Repaying a loan is not an expense. Only the interest would be.") },
    { id: "drawings", from: 2, label: Kit.t("Owner takes out 500"), needs: { cash: 500 }, lines: [["capital", 500, 0], ["cash", 0, 500]],
      why: Kit.t("Money leaves the business (credit Cash & cash equivalents) and the owner's stake goes down (debit Owner's capital). It is not a wage and not an expense, so profit is untouched.") },
  ];

  var posted = []; // events in the order they were clicked
  var frame = Kit.frame(root, Kit.t("A bakery's first month"));
  var levels = Kit.levels([Kit.t("the basics"), Kit.t("the two reports"), Kit.t("credit and loans"), Kit.t("stock")], function () { render(); });

  function balances(list) {
    var totals = {};
    ACCOUNTS.forEach(function (account) { totals[account.id] = 0; });
    list.forEach(function (event) {
      event.lines.forEach(function (line) {
        var account = byId[line[0]];
        var debitNormal = account.type === "asset" || account.type === "expense";
        totals[line[0]] += debitNormal ? line[1] - line[2] : line[2] - line[1];
      });
    });
    return totals;
  }

  function allowed(event, totals) {
    if (!event.needs) return true;
    return Object.keys(event.needs).every(function (id) { return totals[id] >= event.needs[id]; });
  }

  function sum(totals, type) {
    return ACCOUNTS.filter(function (a) { return a.type === type; }).reduce(function (total, a) { return total + totals[a.id]; }, 0);
  }

  function render() {
    var level = levels.level();
    var events = EVENTS.filter(function (event) { return level >= event.from && (event.to === undefined || level <= event.to); });
    var totals = balances(posted);
    var before = balances(posted.slice(0, -1));
    var last = posted[posted.length - 1];
    var changed = {};
    if (last) last.lines.forEach(function (line) { changed[line[0]] = true; });

    var assets = sum(totals, "asset"), liabilities = sum(totals, "liability"), capital = sum(totals, "equity");
    var income = sum(totals, "income"), expenses = sum(totals, "expense"), profit = income - expenses;

    Kit.clear(frame.body);
    Kit.clear(frame.actions);
    frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", disabled: !posted.length, onclick: function () { posted.pop(); render(); } }, Kit.t("Undo")));
    frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", disabled: !posted.length, onclick: function () { posted = []; render(); } }, Kit.t("Start again")));

    frame.body.appendChild(levels.element);

    // 1. Events to choose from
    frame.body.appendChild(h("div",
      h("div.widget-label", posted.length ? Kit.t("What happens next?") : Kit.t("Pick something that happens in the business")),
      h("div.flex.flex-wrap.gap-2", events.map(function (event) {
        var ok = allowed(event, totals);
        return h("button.widget-btn", { type: "button", disabled: !ok, title: ok ? "" : Kit.t("Not possible yet: there is not enough in the accounts it uses"), onclick: function () { posted.push(event); render(); } }, event.label);
      }))));

    // 2. The journal entry for the last event
    if (last) {
      var debitTotal = 0, creditTotal = 0;
      var rows = last.lines.map(function (line) {
        debitTotal += line[1]; creditTotal += line[2];
        return h("tr", h("td", { class: line[2] ? "ps-8" : "" }, byId[line[0]].name), h("td.num", line[1] ? money(line[1]) : ""), h("td.num", line[2] ? money(line[2]) : ""));
      });
      frame.body.appendChild(h("div.grid.gap-4.md:grid-cols-2",
        h("div.widget-panel",
          h("div.widget-panel-title", Kit.t("The entry: {0}", last.label)),
          h("table", h("thead", h("tr", h("th", Kit.t("Account")), h("th.num", Kit.t("Debit")), h("th.num", Kit.t("Credit")))),
            h("tbody", rows),
            h("tfoot", h("tr.font-semibold", h("td", Kit.t("Total")), h("td.num", money(debitTotal)), h("td.num", money(creditTotal)))))),
        h("div.widget-say", h("strong", Kit.t("Why?") + " "), last.why)));
    } else {
      frame.body.appendChild(h("div.widget-say", Kit.t("The business is brand new: every account is at zero. Click an event above. Each one changes at least two accounts, and the debits always equal the credits.")));
    }

    // 3. The equation as two bars of equal length
    var scale = Math.max(assets, 1);
    function segment(value, label, colour) {
      if (value <= 0) return null;
      return h("div.flex.h-9.items-center.justify-center.overflow-hidden.whitespace-nowrap.px-1.text-xs.font-semibold.text-white", { class: colour, style: "width:" + (value / scale * 100) + "%", title: label + " " + money(value) }, value / scale > 0.16 ? label : "");
    }
    frame.body.appendChild(h("div.widget-panel",
      h("div.widget-panel-title", Kit.t("The accounting equation")),
      h("div.space-y-2.p-3",
        h("div.flex.items-center.gap-3", h("div.w-28.flex-none.text-xs.font-semibold.text-slate-600", Kit.t("What it has")),
          h("div.flex.flex-auto.overflow-hidden.rounded.bg-slate-100", segment(assets, Kit.t("Assets"), "bg-sky-600") || h("div.h-9")),
          h("div.w-20.flex-none.num.font-semibold", money(assets))),
        h("div.flex.items-center.gap-3", h("div.w-28.flex-none.text-xs.font-semibold.text-slate-600", Kit.t("Who it belongs to")),
          h("div.flex.flex-auto.overflow-hidden.rounded.bg-slate-100", segment(liabilities, Kit.t("Liabilities"), "bg-rose-500"), segment(capital, Kit.t("Owner's capital"), "bg-violet-600"), segment(profit, Kit.t("Profit"), "bg-emerald-600"), (liabilities + capital + Math.max(profit, 0)) <= 0 ? h("div.h-9") : null),
          h("div.w-20.flex-none.num.font-semibold", money(liabilities + capital + profit))),
        h("p.text-xs.text-slate-500", (profit < 0
          ? Kit.t("Assets {0} = Liabilities {1} + Equity {2} (the owner's capital of {3} less a loss of {4}).", money(assets), money(liabilities), money(capital + profit), money(capital), money(-profit))
          : Kit.t("Assets {0} = Liabilities {1} + Equity {2}.", money(assets), money(liabilities), money(capital + profit))) + " " + Kit.t("The two bars are always the same length.")))));

    if (level < 1) return;

    // 4. Statements
    function line(account) {
      var row = h("tr", h("td", account.name, account.hint ? h("span.block.text-xs.text-slate-400", account.hint) : null), h("td.num", money(totals[account.id], true)));
      if (changed[account.id] && totals[account.id] !== before[account.id]) Kit.flash(row);
      return row;
    }
    function group(title, type) {
      var accounts = ACCOUNTS.filter(function (a) { return a.type === type && (a.level <= level || totals[a.id] !== 0); });
      if (!accounts.length) return [];
      return [h("tr", h("td.pt-3.text-xs.font-bold.uppercase.tracking-wide.text-slate-500", { colSpan: 2 }, title))].concat(accounts.map(line));
    }
    function total(label, value, strong) {
      return h("tr", { class: strong ? "font-bold text-slate-900" : "font-semibold" }, h("td", label), h("td.num", money(value)));
    }
    var profitRow = h("tr", h("td", Kit.t("Profit so far"), h("span.block.text-xs.text-slate-400", Kit.t("from the profit and loss statement"))), h("td.num", money(profit, true)));
    if (last && last.lines.some(function (l) { return byId[l[0]].type === "income" || byId[l[0]].type === "expense"; })) Kit.flash(profitRow);

    frame.body.appendChild(h("div.grid.gap-4.md:grid-cols-2",
      h("div.widget-panel",
        h("div.widget-panel-title", Kit.t("Balance sheet: where the business stands")),
        h("table", h("tbody",
          group(Kit.t("Assets"), "asset"), total(Kit.t("Total assets"), assets),
          group(Kit.t("Liabilities"), "liability"), level >= 2 || liabilities ? total(Kit.t("Total liabilities"), liabilities) : null,
          h("tr", h("td.pt-3.text-xs.font-bold.uppercase.tracking-wide.text-slate-500", { colSpan: 2 }, Kit.t("Equity"))),
          line(byId.capital), profitRow, total(Kit.t("Total equity"), capital + profit),
          total(Kit.t("Liabilities + equity"), liabilities + capital + profit, true)))),
      h("div.widget-panel",
        h("div.widget-panel-title", Kit.t("Profit and loss: how it performed")),
        h("table", h("tbody",
          group(Kit.t("Income"), "income"), total(Kit.t("Total income"), income),
          group(Kit.t("Expenses"), "expense"), total(Kit.t("Total expenses"), expenses),
          total(profit < 0 ? Kit.t("Net loss") : Kit.t("Net profit"), profit, true))),
        h("p.px-3.py-2.text-xs.text-slate-500", Kit.t("Cash & cash equivalents is {0} and profit is {1}. They are rarely the same number, and the entries you posted show why.", money(totals.cash), money(profit))))));
  }

  render();
});
