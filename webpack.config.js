const { resolve, join } = require("path");

module.exports = {
    mode: "none",
    entry: "./src/index.js",
    target: ["web", "es5"],
    output: {
        filename: "index.js",
        path: resolve(__dirname, "dist"),
        library: {
            type: "umd"
        },
        globalObject: "this"
    },
    externals: {
        store: "store"
    },
    module: {
        rules: [{
            test: /\.js$/,
            loader: "buble-loader",
            include: join(__dirname, "src"),
            options: {
                objectAssign: "Object.assign"
            }
        }]
    }
};
