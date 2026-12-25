// Two small examples for the debits and credits guide:
//   <div data-widget="dc-rule"></div>   pick an account type and a direction, see debit or credit
//   <div data-widget="dc-quiz"></div>   ten everyday events: choose the account to debit and the account to credit
(function () {
  "use strict";
  var h = Kit.h;

  var TYPES = [
    { id: "asset", name: "Asset", example: "Cash & cash equivalents, Accounts receivable, Inventory on hand", up: "Debit", statement: "Balance sheet" },
    { id: "expense", name: "Expense", example: "Rent, Wages, Cost of goods sold", up: "Debit", statement: "Profit and loss" },
    { id: "liability", name: "Liability", example: "Accounts payable, Bank loan, Tax payable", up: "Credit", statement: "Balance sheet" },
    { id: "equity", name: "Equity", example: "Owner's capital, Retained earnings", up: "Credit", statement: "Balance sheet" },
    { id: "income", name: "Income", example: "Sales, Interest received", up: "Credit", statement: "Profit and loss" },
  ];

  Kit.widget("dc-rule", function (root) {
    var frame = Kit.frame(root, "Debit or credit?");
    var type = TYPES[0];
    var direction = "up";

    function render() {
      Kit.clear(frame.body);
      var side = direction === "up" ? type.up : (type.up === "Debit" ? "Credit" : "Debit");
      frame.body.appendChild(h("div.grid.gap-4.sm:grid-cols-2",
        h("div", h("div.widget-label", "The account is a kind of"),
          h("div.flex.flex-wrap.gap-2", TYPES.map(function (t) {
            return h("button.widget-btn", { type: "button", class: t === type ? "widget-btn-primary" : "", onclick: function () { type = t; render(); } }, t.name);
          }))),
        h("div", h("div.widget-label", "and its balance should go"),
          h("div.flex.gap-2",
            h("button.widget-btn", { type: "button", class: direction === "up" ? "widget-btn-primary" : "", onclick: function () { direction = "up"; render(); } }, "▲ Up"),
            h("button.widget-btn", { type: "button", class: direction === "down" ? "widget-btn-primary" : "", onclick: function () { direction = "down"; render(); } }, "▼ Down")))));
      frame.body.appendChild(h("div.flex.items-center.gap-4.rounded-lg.border.border-slate-200.p-4",
        h("div.flex.h-16.w-28.flex-none.items-center.justify-center.rounded-lg.text-xl.font-bold.text-white", { class: side === "Debit" ? "bg-sky-600" : "bg-rose-500" }, side),
        h("div.leading-6",
          h("div", "To make ", h("strong", type.name.toLowerCase() === "asset" || type.name === "Expense" || type.name === "Equity" || type.name === "Income" ? "an " + type.name.toLowerCase() : "a " + type.name.toLowerCase()), " account go " + direction + ", ", h("strong", side.toLowerCase()), " it."),
          h("div.text-xs.text-slate-500", "Examples: " + type.example + ". Reported on the " + type.statement.toLowerCase() + "."))));
      frame.body.appendChild(h("p.text-xs.text-slate-500", "Assets and expenses go up with a debit. Liabilities, equity and income go up with a credit. Going down is always the opposite side."));
    }
    render();
  });

  var QUESTIONS = [
    { text: "You pay 600 rent from the bank account.", accounts: ["Rent", "Cash & cash equivalents", "Accounts payable", "Sales"], debit: "Rent", credit: "Cash & cash equivalents",
      why: "Rent is an expense and it went up: debit. Cash & cash equivalents is an asset and it went down: credit." },
    { text: "You send a customer an invoice for 2,000. They will pay next month.", accounts: ["Cash & cash equivalents", "Accounts receivable", "Sales", "Accounts payable"], debit: "Accounts receivable", credit: "Sales",
      why: "The customer owes you: the asset Accounts receivable goes up (debit). You earned income: Sales goes up (credit). The bank is not involved yet." },
    { text: "That customer pays the 2,000 into your bank account.", accounts: ["Cash & cash equivalents", "Accounts receivable", "Sales", "Owner's capital"], debit: "Cash & cash equivalents", credit: "Accounts receivable",
      why: "One asset replaces another. Cash goes up (debit), the customer's debt goes down (credit). Sales is not touched again." },
    { text: "A supplier's bill for 350 of electricity arrives. You will pay it later.", accounts: ["Electricity", "Cash & cash equivalents", "Accounts payable", "Accounts receivable"], debit: "Electricity", credit: "Accounts payable",
      why: "The expense exists now (debit Electricity) and so does the debt to the supplier (credit Accounts payable, a liability going up)." },
    { text: "You pay that 350 electricity bill.", accounts: ["Electricity", "Cash & cash equivalents", "Accounts payable", "Sales"], debit: "Accounts payable", credit: "Cash & cash equivalents",
      why: "The liability goes down (debit Accounts payable) and cash goes down (credit). The expense was recorded when the bill arrived." },
    { text: "The owner transfers 5,000 of their own money into the business.", accounts: ["Cash & cash equivalents", "Sales", "Owner's capital", "Bank loan"], debit: "Cash & cash equivalents", credit: "Owner's capital",
      why: "Cash goes up (debit). It is not a sale and not a loan: it is the owner's stake, an equity account going up (credit)." },
    { text: "You buy a delivery van for 18,000 with a bank loan. The bank pays the dealer directly.", accounts: ["Motor vehicles", "Cash & cash equivalents", "Bank loan", "Vehicle expenses"], debit: "Motor vehicles", credit: "Bank loan",
      why: "You gained an asset that will last for years (debit Motor vehicles) and a liability (credit Bank loan). Your own bank account never moved." },
    { text: "You buy goods for resale costing 900 and pay by card straight away.", accounts: ["Inventory on hand", "Cost of goods sold", "Cash & cash equivalents", "Accounts payable"], debit: "Inventory on hand", credit: "Cash & cash equivalents",
      why: "Goods you still hold are an asset (debit Inventory on hand). They only become Cost of goods sold when you sell them." },
    { text: "The bank charges a 12 monthly fee.", accounts: ["Bank charges", "Cash & cash equivalents", "Bank loan", "Sales"], debit: "Bank charges", credit: "Cash & cash equivalents",
      why: "An expense went up (debit Bank charges) and the bank balance went down (credit Cash & cash equivalents)." },
    { text: "You refund a customer 150 in cash for a returned item that you had sold for cash.", accounts: ["Sales", "Cash & cash equivalents", "Accounts receivable", "Accounts payable"], debit: "Sales", credit: "Cash & cash equivalents",
      why: "Income goes down, which is the opposite of its normal side: debit Sales. Cash goes down: credit." },
  ];

  Kit.widget("dc-quiz", function (root) {
    var frame = Kit.frame(root, "Which account is debited, which is credited?");
    var index = 0, score = 0, debit = null, credit = null, checked = false;

    function choice(label, current, set) {
      var question = QUESTIONS[index];
      return h("div", h("div.widget-label", label), h("div.flex.flex-wrap.gap-2", question.accounts.map(function (account) {
        var cls = account === current ? "widget-btn-primary" : "";
        if (checked) {
          var right = label === "Debit" ? question.debit : question.credit;
          cls = account === right ? "!border-emerald-600 !bg-emerald-600 !text-white" : (account === current ? "!border-rose-500 !bg-rose-500 !text-white" : "");
        }
        return h("button.widget-btn", { type: "button", class: cls, disabled: checked, onclick: function () { set(account); render(); } }, account);
      })));
    }

    function render() {
      Kit.clear(frame.body);
      Kit.clear(frame.actions);
      frame.actions.appendChild(h("span.text-xs.font-semibold.text-slate-500", index < QUESTIONS.length ? "Question " + (index + 1) + " of " + QUESTIONS.length + " · " + score + " right" : ""));
      if (index >= QUESTIONS.length) {
        frame.body.appendChild(h("div.widget-say", h("strong", "You got " + score + " of " + QUESTIONS.length + ". "),
          score === QUESTIONS.length ? "Perfect. You can read any journal entry Manager shows you." : score >= 7 ? "Good. The pattern is sinking in." : "It takes a few rounds. Remember: assets and expenses go up with a debit, everything else goes up with a credit."));
        frame.body.appendChild(h("button.widget-btn.widget-btn-primary", { type: "button", onclick: function () { index = 0; score = 0; debit = credit = null; checked = false; render(); } }, "Try again"));
        return;
      }
      var question = QUESTIONS[index];
      frame.body.appendChild(h("p.text-base.font-semibold.text-slate-900", question.text));
      frame.body.appendChild(choice("Debit", debit, function (a) { debit = a; if (credit === a) credit = null; }));
      frame.body.appendChild(choice("Credit", credit, function (a) { credit = a; if (debit === a) debit = null; }));
      if (!checked) {
        frame.body.appendChild(h("button.widget-btn.widget-btn-primary", { type: "button", disabled: !debit || !credit, onclick: function () {
          checked = true;
          if (debit === question.debit && credit === question.credit) score++;
          render();
        } }, "Check"));
      } else {
        var right = debit === question.debit && credit === question.credit;
        frame.body.appendChild(h("div.widget-say", h("strong", right ? "Right. " : "Not quite. "), "Debit " + question.debit + ", credit " + question.credit + ". " + question.why));
        frame.body.appendChild(h("button.widget-btn.widget-btn-primary", { type: "button", onclick: function () { index++; debit = credit = null; checked = false; render(); } }, index + 1 < QUESTIONS.length ? "Next question" : "See my score"));
      }
    }
    render();
  });
})();
