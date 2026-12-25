import typography from "@tailwindcss/typography";

export default {
  // The built pages contain every class in use; the interactive examples add theirs from JavaScript.
  content: ["./_site/**/*.html", "./public/js/**/*.js"],
  plugins: [typography],
};
