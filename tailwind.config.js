import typography from "@tailwindcss/typography";

export default {
  // The built pages contain every class in use; the interactive examples add theirs from JavaScript.
  content: ["./_site/**/*.html", "./public/js/**/*.js"],
  // Classes with a decimal point are written as "div.p-2.5" in the examples, which the scanner
  // cannot always tell apart from two classes. List them here when an example uses a new one.
  safelist: ["p-2.5", "px-1.5", "px-2.5", "py-0.5", "!py-0.5", "gap-1.5", "space-y-0.5"],
  plugins: [typography],
};
