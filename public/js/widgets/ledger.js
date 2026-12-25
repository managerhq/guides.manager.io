// Double-entry playground: pick everyday business events and watch the journal entry,
// the account balances and the two financial statements change.
// Options (data attributes on the element):
//   data-events="invest,loan,..."   limit the events offered (default: all)
//   data-show="equation"            show only the equation bars and the journal (no statements)
Kit.widget("ledger", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;

  var ACCOUNTS = [
    { id: "cash", name: "Cash & cash equivalents", type: "asset" },
    { id: "ar", name: "Accounts receivable", type: "asset", hint: "money customers owe you" },
    { id: "stock", name: "Inventory on hand", type: "asset", hint: "goods waiting to be sold" },
    { id: "equipment", name: "Equipment", type: "asset" },
    { id: "ap", name: "Accounts payable", type: "liability", hint: "money you owe suppliers" },
    { id: "loan", name: "Bank loan", type: "liability" },
    { id: "capital", name: "Owner's capital", type: "equity", hint: "what the owner put in, less what they took out" },
    { id: "sales", name: "Sales", type: "income" },
    { id: "cogs", name: "Cost of goods sold", type: "expense" },
    { id: "rent", name: "Rent", type: "expense" },
    { id: "wages", name: "Wages", type: "expense" },
  ];
  var byId = {};
  ACCOUNTS.forEach(function (account) { byId[account.id] = account; });

  // lines: [account, debit, credit]
  var EVENTS = [
    { id: "invest", label: "Owner puts in 10,000", lines: [["cash", 10000, 0], ["capital", 0, 10000]],
      why: "The bank balance goes up, so the asset Cash & cash equivalents is debited. The money came from the owner, so the business now owes it back to them one day: Owner's capital is credited. Nothing was earned, so there is no profit." },
    { id: "loan", label: "Borrow 5,000 from the bank", lines: [["cash", 5000, 0], ["loan", 0, 5000]],
      why: "More cash (debit an asset), and a new debt of the same size (credit a liability). Borrowing is not income." },
    { id: "oven", label: "Buy an oven for 3,000", lines: [["equipment", 3000, 0], ["cash", 0, 3000]],
      why: "One asset is swapped for another: Equipment goes up (debit), Cash & cash equivalents goes down (credit). Total assets do not change, and neither does profit. The oven will become an expense slowly, through depreciation." },
    { id: "buystock", label: "Buy 800 of flour on credit", lines: [["stock", 800, 0], ["ap", 0, 800]],
      why: "The flour is on your shelf (debit Inventory on hand) but you have not paid yet, so you owe the supplier (credit Accounts payable). No expense yet: the flour becomes an expense when the cakes are sold." },
    { id: "invoice", label: "Invoice a café 1,200 for cakes", needs: { stock: 500 }, lines: [["ar", 1200, 0], ["sales", 0, 1200], ["cogs", 500, 0], ["stock", 0, 500]],
      why: "Two things happen. You earned 1,200 even though no money arrived: the café owes you (debit Accounts receivable) and that is income (credit Sales). And 500 of ingredients left the shelf (credit Inventory on hand) and became an expense (debit Cost of goods sold). Profit rises by 700." },
    { id: "getpaid", label: "The café pays 1,200", needs: { ar: 1200 }, lines: [["cash", 1200, 0], ["ar", 0, 1200]],
      why: "Cash goes up (debit) and the customer's debt disappears (credit Accounts receivable). Profit does not move: the income was already counted when you invoiced." },
    { id: "cashsale", label: "Sell 400 of bread for cash", needs: { stock: 150 }, lines: [["cash", 400, 0], ["sales", 0, 400], ["cogs", 150, 0], ["stock", 0, 150]],
      why: "A sale paid on the spot: Cash & cash equivalents is debited and Sales credited. The bread cost 150 to make, which moves from Inventory on hand to Cost of goods sold." },
    { id: "paysupplier", label: "Pay the supplier 800", needs: { ap: 800, cash: 800 }, lines: [["ap", 800, 0], ["cash", 0, 800]],
      why: "The debt is settled (debit Accounts payable) with money from the bank (credit Cash & cash equivalents). No expense here either: paying a debt is not a cost." },
    { id: "rent", label: "Pay 600 rent", needs: { cash: 600 }, lines: [["rent", 600, 0], ["cash", 0, 600]],
      why: "Rent is used up straight away, so it is an expense (debit Rent). Cash & cash equivalents goes down (credit). Profit falls by 600." },
    { id: "wages", label: "Pay 900 wages", needs: { cash: 900 }, lines: [["wages", 900, 0], ["cash", 0, 900]],
      why: "An expense (debit Wages) paid from the bank (credit Cash & cash equivalents). Profit falls by 900." },
    { id: "repay", label: "Repay 1,000 of the loan", needs: { loan: 1000, cash: 1000 }, lines: [["loan", 1000, 0], ["cash", 0, 1000]],
      why: "The debt shrinks (debit Bank loan) and so does the bank balance (credit Cash & cash equivalents). Repaying a loan is not an expense. Only the interest would be." },
    { id: "drawings", label: "Owner takes out 500", needs: { cash: 500 }, lines: [["capital", 500, 0], ["cash", 0, 500]],
      why: "Money leaves the business (credit Cash & cash equivalents) and the owner's stake goes down (debit Owner's capital). It is not a wage and not an expense, so profit is untouched." },
  ];

  var wanted = (root.dataset.events || "").split(",").filter(Boolean);
  var events = wanted.length ? EVENTS.filter(function (event) { return wanted.indexOf(event.id) >= 0; }) : EVENTS;
  var compact = root.dataset.show === "equation";

  var posted = []; // events in the order they were clicked
  var frame = Kit.frame(root, root.dataset.title || "A bakery's first month");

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
    var totals = balances(posted);
    var before = balances(posted.slice(0, -1));
    var last = posted[posted.length - 1];
    var changed = {};
    if (last) last.lines.forEach(function (line) { changed[line[0]] = true; });

    var assets = sum(totals, "asset"), liabilities = sum(totals, "liability"), capital = sum(totals, "equity");
    var income = sum(totals, "income"), expenses = sum(totals, "expense"), profit = income - expenses;

    Kit.clear(frame.body);
    Kit.clear(frame.actions);
    frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", disabled: !posted.length, onclick: function () { posted.pop(); render(); } }, "Undo"));
    frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", disabled: !posted.length, onclick: function () { posted = []; render(); } }, "Start again"));

    // 1. Events to choose from
    frame.body.appendChild(h("div",
      h("div.widget-label", posted.length ? "What happens next?" : "Pick something that happens in the business"),
      h("div.flex.flex-wrap.gap-2", events.map(function (event) {
        var ok = allowed(event, totals);
        return h("button.widget-btn", { type: "button", disabled: !ok, title: ok ? "" : "Not possible yet: there is not enough in the accounts it uses", onclick: function () { posted.push(event); render(); } }, event.label);
      }))));

    // 2. The journal entry for the last event
    if (last) {
      var debitTotal = 0, creditTotal = 0;
      var rows = last.lines.map(function (line) {
        debitTotal += line[1]; creditTotal += line[2];
        return h("tr", h("td", { class: line[2] ? "pl-8" : "" }, byId[line[0]].name), h("td.num", line[1] ? money(line[1]) : ""), h("td.num", line[2] ? money(line[2]) : ""));
      });
      frame.body.appendChild(h("div.grid.gap-4.md:grid-cols-2",
        h("div.widget-panel",
          h("div.widget-panel-title", "The entry: " + last.label),
          h("table", h("thead", h("tr", h("th", "Account"), h("th.num", "Debit"), h("th.num", "Credit"))),
            h("tbody", rows),
            h("tfoot", h("tr.font-semibold", h("td", "Total"), h("td.num", money(debitTotal)), h("td.num", money(creditTotal)))))),
        h("div.widget-say", h("strong", "Why? "), last.why)));
    } else {
      frame.body.appendChild(h("div.widget-say", "The business is brand new: every account is at zero. Click an event above. Each one changes at least two accounts, and the debits always equal the credits."));
    }

    // 3. The equation as two bars of equal length
    var scale = Math.max(assets, 1);
    function segment(value, label, colour) {
      if (value <= 0) return null;
      return h("div.flex.h-9.items-center.justify-center.overflow-hidden.whitespace-nowrap.px-1.text-xs.font-semibold.text-white", { class: colour, style: "width:" + (value / scale * 100) + "%", title: label + " " + money(value) }, value / scale > 0.16 ? label : "");
    }
    frame.body.appendChild(h("div.widget-panel",
      h("div.widget-panel-title", "The accounting equation"),
      h("div.space-y-2.p-3",
        h("div.flex.items-center.gap-3", h("div.w-28.flex-none.text-xs.font-semibold.text-slate-600", "What it has"),
          h("div.flex.flex-auto.overflow-hidden.rounded.bg-slate-100", segment(assets, "Assets", "bg-sky-600") || h("div.h-9")),
          h("div.w-20.flex-none.num.font-semibold", money(assets))),
        h("div.flex.items-center.gap-3", h("div.w-28.flex-none.text-xs.font-semibold.text-slate-600", "Who it belongs to"),
          h("div.flex.flex-auto.overflow-hidden.rounded.bg-slate-100", segment(liabilities, "Liabilities", "bg-rose-500"), segment(capital, "Owner's capital", "bg-violet-600"), segment(profit, "Profit", "bg-emerald-600"), (liabilities + capital + Math.max(profit, 0)) <= 0 ? h("div.h-9") : null),
          h("div.w-20.flex-none.num.font-semibold", money(liabilities + capital + profit))),
        h("p.text-xs.text-slate-500", "Assets " + money(assets) + " = Liabilities " + money(liabilities) + " + Equity " + money(capital + profit) +
          (profit < 0 ? " (the owner's capital of " + money(capital) + " less a loss of " + money(-profit) + ")" : "") + ". The two bars are always the same length."))));

    if (compact) return;

    // 4. Statements
    function line(account) {
      var row = h("tr", h("td", account.name, account.hint ? h("span.block.text-xs.text-slate-400", account.hint) : null), h("td.num", money(totals[account.id], true)));
      if (changed[account.id] && totals[account.id] !== before[account.id]) Kit.flash(row);
      return row;
    }
    function group(title, type) {
      var accounts = ACCOUNTS.filter(function (a) { return a.type === type; });
      return [h("tr", h("td.pt-3.text-xs.font-bold.uppercase.tracking-wide.text-slate-500", { colSpan: 2 }, title))].concat(accounts.map(line));
    }
    function total(label, value, strong) {
      return h("tr", { class: strong ? "font-bold text-slate-900" : "font-semibold" }, h("td", label), h("td.num", money(value)));
    }
    var profitRow = h("tr", h("td", "Profit so far", h("span.block.text-xs.text-slate-400", "from the profit and loss statement")), h("td.num", money(profit, true)));
    if (last && last.lines.some(function (l) { return byId[l[0]].type === "income" || byId[l[0]].type === "expense"; })) Kit.flash(profitRow);

    frame.body.appendChild(h("div.grid.gap-4.md:grid-cols-2",
      h("div.widget-panel",
        h("div.widget-panel-title", "Balance sheet: where the business stands"),
        h("table", h("tbody",
          group("Assets", "asset"), total("Total assets", assets),
          group("Liabilities", "liability"), total("Total liabilities", liabilities),
          h("tr", h("td.pt-3.text-xs.font-bold.uppercase.tracking-wide.text-slate-500", { colSpan: 2 }, "Equity")),
          line(byId.capital), profitRow, total("Total equity", capital + profit),
          total("Liabilities + equity", liabilities + capital + profit, true)))),
      h("div.widget-panel",
        h("div.widget-panel-title", "Profit and loss: how it performed"),
        h("table", h("tbody",
          group("Income", "income"), total("Total income", income),
          group("Expenses", "expense"), total("Total expenses", expenses),
          total(profit < 0 ? "Net loss" : "Net profit", profit, true))),
        h("p.px-3.py-2.text-xs.text-slate-500", "Cash & cash equivalents is " + money(totals.cash) + " and profit is " + money(profit) + ". They are rarely the same number, and the entries you posted show why."))));
  }

  render();
});
