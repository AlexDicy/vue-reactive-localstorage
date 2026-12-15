const neostandard = require("neostandard");

module.exports = [
    ...neostandard({
        env: ["browser"],
        semi: true,
        ignores: ["dist/**", "test/**"]
    }),
    {
        rules: {
            "@stylistic/indent": ["error", 4],
            "@stylistic/space-before-function-paren": ["error", {
                anonymous: "always",
                named: "never",
                asyncArrow: "always"
            }],
            "@stylistic/quotes": ["error", "double"]
        }
    }
];
