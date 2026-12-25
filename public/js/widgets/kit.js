// Shared helpers for the interactive examples. Each example is a file in this folder that calls
// Kit.widget("name", build): build(root) fills every <div data-widget="name"></div> on the page.
window.Kit = (function () {
  "use strict";

  // h("div.class-a.class-b", { onclick: fn, title: "x" }, child, child…) -> element
  function h(spec, attributes) {
    var parts = spec.split(/\.(?!\d)/); // a dot before a digit belongs to a class such as p-2.5
    var element = document.createElement(parts[0] || "div");
    if (parts.length > 1) element.className = parts.slice(1).join(" ");
    var children = Array.prototype.slice.call(arguments, 1);
    if (attributes && typeof attributes === "object" && !attributes.nodeType && !Array.isArray(attributes)) {
      children.shift();
      Object.keys(attributes).forEach(function (key) {
        var value = attributes[key];
        if (value === null || value === undefined || value === false) return;
        if (key.slice(0, 2) === "on") element.addEventListener(key.slice(2), value);
        else if (key === "class") element.className += (element.className ? " " : "") + value;
        else if (key === "html") element.innerHTML = value;
        else if (key in element && key !== "list") { try { element[key] = value; } catch (e) { element.setAttribute(key, value); } }
        else element.setAttribute(key, value);
      });
    }
    append(element, children);
    return element;
  }

  function append(element, children) {
    children.forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      if (Array.isArray(child)) append(element, child);
      else element.appendChild(child.nodeType ? child : document.createTextNode(String(child)));
    });
  }

  function clear(element) {
    while (element.firstChild) element.removeChild(element.firstChild);
    return element;
  }

  // 1234.5 -> "1,234.50"; zero shows as "-" when dash is true.
  function money(value, dash, decimals) {
    var rounded = round(value, decimals === undefined ? 2 : decimals);
    if (dash && rounded === 0) return "–";
    var text = Math.abs(rounded).toLocaleString("en-US", { minimumFractionDigits: decimals === undefined ? 2 : decimals, maximumFractionDigits: decimals === undefined ? 2 : decimals });
    return rounded < 0 ? "(" + text + ")" : text;
  }

  function qty(value) {
    return (Math.round(value * 1000) / 1000).toLocaleString("en-US");
  }

  function round(value, decimals) {
    var factor = Math.pow(10, decimals === undefined ? 2 : decimals);
    return Math.round((value + Number.EPSILON * Math.sign(value)) * factor) / factor;
  }

  // The frame every example shares: a header with a title and a body.
  function frame(root, title) {
    clear(root);
    root.classList.add("widget", "not-prose");
    var actions = h("div.ms-auto.flex.flex-wrap.gap-2");
    var body = h("div.widget-body");
    root.appendChild(h("div.widget-head", h("span.widget-badge", t("Try it")), h("span.widget-title", title), actions));
    root.appendChild(body);
    return { body: body, actions: actions };
  }

  function flash(element) {
    element.classList.remove("flash");
    void element.offsetWidth; // restart the animation
    element.classList.add("flash");
  }

  function widget(name, build) {
    function start() {
      document.querySelectorAll('[data-widget="' + name + '"]').forEach(function (root) {
        if (root.dataset.ready) return;
        root.dataset.ready = "1";
        try { build(root); } catch (error) {
          root.textContent = t("This interactive example could not start.");
          if (window.console) console.error(error);
        }
      });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }

  // A labelled number field. Returns { element, input, value() }.
  function numberField(label, value, options) {
    options = options || {};
    var input = h("input.widget-input", { type: "number", value: value, step: options.step || "any", min: options.min, max: options.max, inputMode: "decimal" });
    var element = h("label.block", h("span.widget-label", label), input);
    return { element: element, input: input, value: function () { var n = parseFloat(input.value); return isFinite(n) ? n : 0; } };
  }

  function select(label, options, value) {
    var input = h("select.widget-input", options.map(function (option) {
      return h("option", { value: option.value, selected: option.value === value }, option.label);
    }));
    return { element: h("label.block", h("span.widget-label", label), input), input: input, value: function () { return input.value; } };
  }

  // Complexity control. Every example starts with the bare idea (level 0). names[1..] are parts the
  // reader can add, one at a time and in order. Returns { element, level() }; onChange(level) fires on change.
  // The element survives Kit.clear, so an example can append it again each time it redraws.
  function levels(names, onChange) {
    var level = 0;
    var element = h("div.flex.flex-wrap.items-center.gap-2.rounded-lg.bg-slate-50.px-3.py-2.text-xs");
    function set(next) { level = next; draw(); onChange(level); }
    function draw() {
      clear(element);
      element.appendChild(h("span.font-semibold.text-slate-500", level === 0 ? t("This is the simple version.") : t("Added:")));
      names.forEach(function (name, index) {
        if (index === 0 || index > level) return;
        element.appendChild(h("button.rounded-full.border.border-indigo-200.bg-indigo-50.px-2.5.py-1.font-semibold.text-indigo-800", { type: "button", title: t("Remove this part"), onclick: function () { set(index - 1); } }, name + " ×"));
      });
      if (level < names.length - 1) {
        element.appendChild(h("button.rounded-full.border.border-dashed.border-indigo-400.bg-white.px-2.5.py-1.font-semibold.text-indigo-700", { type: "button", onclick: function () { set(level + 1); } }, t("+ Add {0}", names[level + 1])));
      } else {
        element.appendChild(h("span.text-slate-500", t("That is the full picture.")));
      }
    }
    draw();
    return { element: element, level: function () { return level; } };
  }

  // Text shown by an example goes through Kit.t so it can be translated. The English sentence is the key:
  //   Kit.t("Undo")    Kit.t("{0} is left over.", money(left))
  // A translated page loads /js/widgets/i18n/<language>.js first, which sets window.KitStrings to
  // { "English sentence": "translation", ... }. A sentence with no translation is shown in English.
  function t(text) {
    var strings = window.KitStrings || {};
    var out = Object.prototype.hasOwnProperty.call(strings, text) && strings[text] ? strings[text] : text;
    var args = arguments;
    return out.replace(/\{(\d+)\}/g, function (match, n) { var value = args[Number(n) + 1]; return value === undefined ? match : String(value); });
  }

  return { t: t, levels: levels, h: h, clear: clear, money: money, qty: qty, round: round, frame: frame, flash: flash, widget: widget, numberField: numberField, select: select };
})();
