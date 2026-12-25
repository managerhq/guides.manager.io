// Two small examples for the debits and credits guide:
//   <div data-widget="dc-rule"></div>   pick an account type and a direction, see debit or credit
//   <div data-widget="dc-quiz"></div>   ten everyday events: choose the account to debit and the account to credit
(function () {
  "use strict";
  var h = Kit.h;

  // Strings looked up at run time:
  void function strings() {
    Kit.t("Debit");
    Kit.t("Credit");
    Kit.t("Asset");
    Kit.t("To make [an asset] account go up, [debit] it.");
    Kit.t("To make [an asset] account go down, [credit] it.");
    Kit.t("Examples: Cash & cash equivalents, Accounts receivable, Inventory on hand. Reported on the balance sheet.");
    Kit.t("Expense");
    Kit.t("To make [an expense] account go up, [debit] it.");
    Kit.t("To make [an expense] account go down, [credit] it.");
    Kit.t("Examples: Rent, Wages, Cost of goods sold. Reported on the profit and loss.");
    Kit.t("Liability");
    Kit.t("To make [a liability] account go up, [credit] it.");
    Kit.t("To make [a liability] account go down, [debit] it.");
    Kit.t("Examples: Accounts payable, Bank loan, Tax payable. Reported on the balance sheet.");
    Kit.t("Equity");
    Kit.t("To make [an equity] account go up, [credit] it.");
    Kit.t("To make [an equity] account go down, [debit] it.");
    Kit.t("Examples: Owner's capital, Retained earnings. Reported on the balance sheet.");
    Kit.t("Income");
    Kit.t("To make [an income] account go up, [credit] it.");
    Kit.t("To make [an income] account go down, [debit] it.");
    Kit.t("Examples: Sales, Interest received. Reported on the profit and loss.");
    Kit.t("You pay 600 rent from the bank account.");
    Kit.t("Rent");
    Kit.t("Cash & cash equivalents");
    Kit.t("Rent is an expense and it went up: debit. Cash & cash equivalents is an asset and it went down: credit.");
    Kit.t("You send a customer an invoice for 2,000. They will pay next month.");
    Kit.t("Accounts receivable");
    Kit.t("Sales");
    Kit.t("The customer owes you: the asset Accounts receivable goes up (debit). You earned income: Sales goes up (credit). The bank is not involved yet.");
    Kit.t("That customer pays the 2,000 into your bank account.");
    Kit.t("One asset replaces another. Cash goes up (debit), the customer's debt goes down (credit). Sales is not touched again.");
    Kit.t("A supplier's bill for 350 of electricity arrives. You will pay it later.");
    Kit.t("Electricity");
    Kit.t("Accounts payable");
    Kit.t("The expense exists now (debit Electricity) and so does the debt to the supplier (credit Accounts payable, a liability going up).");
    Kit.t("You pay that 350 electricity bill.");
    Kit.t("The liability goes down (debit Accounts payable) and cash goes down (credit). The expense was recorded when the bill arrived.");
    Kit.t("The owner transfers 5,000 of their own money into the business.");
    Kit.t("Owner's capital");
    Kit.t("Cash goes up (debit). It is not a sale and not a loan: it is the owner's stake, an equity account going up (credit).");
    Kit.t("You buy a delivery van for 18,000 with a bank loan. The bank pays the dealer directly.");
    Kit.t("Motor vehicles");
    Kit.t("Bank loan");
    Kit.t("You gained an asset that will last for years (debit Motor vehicles) and a liability (credit Bank loan). Your own bank account never moved.");
    Kit.t("You buy goods for resale costing 900 and pay by card straight away.");
    Kit.t("Inventory on hand");
    Kit.t("Goods you still hold are an asset (debit Inventory on hand). They only become Cost of goods sold when you sell them.");
    Kit.t("The bank charges a 12 monthly fee.");
    Kit.t("Bank charges");
    Kit.t("An expense went up (debit Bank charges) and the bank balance went down (credit Cash & cash equivalents).");
    Kit.t("You refund a customer 150 in cash for a returned item that you had sold for cash.");
    Kit.t("Income goes down, which is the opposite of its normal side: debit Sales. Cash goes down: credit.");
    Kit.t("Vehicle expenses");
    Kit.t("Cost of goods sold");
  };

  var TYPES = [
    { id: "asset", name: "Asset", up: "Debit", sayUp: "To make [an asset] account go up, [debit] it.", sayDown: "To make [an asset] account go down, [credit] it.",
      note: "Examples: Cash & cash equivalents, Accounts receivable, Inventory on hand. Reported on the balance sheet." },
    { id: "expense", name: "Expense", up: "Debit", sayUp: "To make [an expense] account go up, [debit] it.", sayDown: "To make [an expense] account go down, [credit] it.",
      note: "Examples: Rent, Wages, Cost of goods sold. Reported on the profit and loss." },
    { id: "liability", name: "Liability", up: "Credit", sayUp: "To make [a liability] account go up, [credit] it.", sayDown: "To make [a liability] account go down, [debit] it.",
      note: "Examples: Accounts payable, Bank loan, Tax payable. Reported on the balance sheet." },
    { id: "equity", name: "Equity", up: "Credit", sayUp: "To make [an equity] account go up, [credit] it.", sayDown: "To make [an equity] account go down, [debit] it.",
      note: "Examples: Owner's capital, Retained earnings. Reported on the balance sheet." },
    { id: "income", name: "Income", up: "Credit", sayUp: "To make [an income] account go up, [credit] it.", sayDown: "To make [an income] account go down, [debit] it.",
      note: "Examples: Sales, Interest received. Reported on the profit and loss." },
  ];

  // "To make [an asset] account go up" -> text with the bracketed words in bold. A translator keeps the brackets.
  function marked(text) {
    return text.split(/\[|\]/).map(function (part, i) { return i % 2 ? h("strong", part) : part; });
  }

  Kit.widget("dc-rule", function (root) {
    var frame = Kit.frame(root, Kit.t("Debit or credit?"));
    var type = TYPES[0];
    var direction = "up";

    function render() {
      Kit.clear(frame.body);
      var side = direction === "up" ? type.up : (type.up === "Debit" ? "Credit" : "Debit");
      frame.body.appendChild(h("div.grid.gap-4.sm:grid-cols-2",
        h("div", h("div.widget-label", Kit.t("The account is a kind of")),
          h("div.flex.flex-wrap.gap-2", TYPES.map(function (item) {
            return h("button.widget-btn", { type: "button", class: item === type ? "widget-btn-primary" : "", onclick: function () { type = item; render(); } }, Kit.t(item.name));
          }))),
        h("div", h("div.widget-label", Kit.t("and its balance should go")),
          h("div.flex.gap-2",
            h("button.widget-btn", { type: "button", class: direction === "up" ? "widget-btn-primary" : "", onclick: function () { direction = "up"; render(); } }, "▲ " + Kit.t("Up")),
            h("button.widget-btn", { type: "button", class: direction === "down" ? "widget-btn-primary" : "", onclick: function () { direction = "down"; render(); } }, "▼ " + Kit.t("Down"))))));
      frame.body.appendChild(h("div.flex.items-center.gap-4.rounded-lg.border.border-slate-200.p-4",
        h("div.flex.h-16.w-28.flex-none.items-center.justify-center.rounded-lg.text-xl.font-bold.text-white", { class: side === "Debit" ? "bg-sky-600" : "bg-rose-500" }, Kit.t(side)),
        h("div.leading-6",
          h("div", marked(Kit.t(direction === "up" ? type.sayUp : type.sayDown))),
          h("div.text-xs.text-slate-500", Kit.t(type.note)))));
      frame.body.appendChild(h("p.text-xs.text-slate-500", Kit.t("Assets and expenses go up with a debit. Liabilities, equity and income go up with a credit. Going down is always the opposite side.")));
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
    var frame = Kit.frame(root, Kit.t("Which account is debited, which is credited?"));
    var index = 0, score = 0, debit = null, credit = null, checked = false;

    function choice(label, current, set) {
      var question = QUESTIONS[index];
      return h("div", h("div.widget-label", Kit.t(label)), h("div.flex.flex-wrap.gap-2", question.accounts.map(function (account) {
        var cls = account === current ? "widget-btn-primary" : "";
        if (checked) {
          var right = label === "Debit" ? question.debit : question.credit;
          cls = account === right ? "!border-emerald-600 !bg-emerald-600 !text-white" : (account === current ? "!border-rose-500 !bg-rose-500 !text-white" : "");
        }
        return h("button.widget-btn", { type: "button", class: cls, disabled: checked, onclick: function () { set(account); render(); } }, Kit.t(account));
      })));
    }

    function render() {
      Kit.clear(frame.body);
      Kit.clear(frame.actions);
      frame.actions.appendChild(h("span.text-xs.font-semibold.text-slate-500", index < QUESTIONS.length ? Kit.t("Question {0} of {1} · {2} right", index + 1, QUESTIONS.length, score) : ""));
      if (index >= QUESTIONS.length) {
        frame.body.appendChild(h("div.widget-say", h("strong", Kit.t("You got {0} of {1}.", score, QUESTIONS.length) + " "),
          score === QUESTIONS.length ? Kit.t("Perfect. You can read any journal entry Manager shows you.") : score >= 7 ? Kit.t("Good. The pattern is sinking in.") : Kit.t("It takes a few rounds. Remember: assets and expenses go up with a debit, everything else goes up with a credit.")));
        frame.body.appendChild(h("button.widget-btn.widget-btn-primary", { type: "button", onclick: function () { index = 0; score = 0; debit = credit = null; checked = false; render(); } }, Kit.t("Try again")));
        return;
      }
      var question = QUESTIONS[index];
      frame.body.appendChild(h("p.text-base.font-semibold.text-slate-900", Kit.t(question.text)));
      frame.body.appendChild(choice("Debit", debit, function (a) { debit = a; if (credit === a) credit = null; }));
      frame.body.appendChild(choice("Credit", credit, function (a) { credit = a; if (debit === a) debit = null; }));
      if (!checked) {
        frame.body.appendChild(h("button.widget-btn.widget-btn-primary", { type: "button", disabled: !debit || !credit, onclick: function () {
          checked = true;
          if (debit === question.debit && credit === question.credit) score++;
          render();
        } }, Kit.t("Check")));
      } else {
        var right = debit === question.debit && credit === question.credit;
        frame.body.appendChild(h("div.widget-say", h("strong", (right ? Kit.t("Right.") : Kit.t("Not quite.")) + " "), Kit.t("Debit {0}, credit {1}.", Kit.t(question.debit), Kit.t(question.credit)) + " " + Kit.t(question.why)));
        frame.body.appendChild(h("button.widget-btn.widget-btn-primary", { type: "button", onclick: function () { index++; debit = credit = null; checked = false; render(); } }, index + 1 < QUESTIONS.length ? Kit.t("Next question") : Kit.t("See my score")));
      }
    }
    render();
  });
})();
